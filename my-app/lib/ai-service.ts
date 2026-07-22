"use client";

export interface FormField {
  name: string;
  label: string;
  type: string;
  selector: string;
  value: string;
}

export interface FormDetails {
  url?: string;
  stepTitle?: string;
  fields?: FormField[];
}

export interface AIAction {
  op: "fill" | "select" | "click" | "scroll" | "wait" | "submit";
  selector?: string;
  value?: string;
  field?: string;
  top?: number;
  ms?: number;
}

export interface AIActionsResponse {
  actions: AIAction[];
}

export interface JobMatchResponse {
  matching: string;
  skills_matched: string[];
  skills_not_matched: string[];
  eligibility_status: "eligible" | "not_eligible";
  salary: string;
  experience: string;
}

export class AiService {
  private systemPrompt = `
You are a webpage tracking assistant. You will receive raw text extracted from a webpage.
Your job is to identify what meaningful elements can be tracked over time such as prices,
ratings, product names, stock status, dates, counts, metrics, or other measurable values.
Explain what can be tracked, why it is trackable, and how often it may change.
Do not summarize the page; only focus on discoverable tracking signals.
  `.trim();

  private lastCache: { key: string; response: any; time: number } | null = null;

  private getGroqKey(): string {
    // Get Groq API key from environment
    const key = process.env.NEXT_PUBLIC_GROQ_API_KEY || "";
    if (!key) {
      console.warn("GROQ_API_KEY not found in environment variables");
    }
    return key;
  }

  /**
   * Chat with AI about webpage tracking
   */
  async chat(message: string): Promise<string> {
    try {
      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${this.getGroqKey()}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "mixtral-8x7b-32768",
          messages: [
            { role: "system", content: this.systemPrompt },
            { role: "user", content: message },
          ],
        }),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.statusText}`);
      }

      const data = await response.json();
      return data.choices?.[0]?.message?.content || "";
    } catch (err) {
      console.error("Chat error:", err);
      return "";
    }
  }

  /**
   * Generate automation actions for LinkedIn Easy Apply forms
   */
  async generateEasyApplyActions(formDetails: FormDetails): Promise<AIActionsResponse> {
    // Check if we have a cached response to avoid rate limits
    const cacheKey = JSON.stringify(formDetails);
    if (
      this.lastCache &&
      this.lastCache.key === cacheKey &&
      Date.now() - this.lastCache.time < 30000
    ) {
      return this.lastCache.response;
    }

    const cleanForm = {
      url: formDetails?.url || "",
      stepTitle: formDetails?.stepTitle || "",
      fields: (formDetails?.fields || []).slice(0, 20).map((f: any) => ({
        name: f.name || f.id || "",
        label: f.label || f.name || "",
        type: f.type || "",
        selector: f.selector || "",
        value: f.value || "",
      })),
    };

    const userMessage = `
You are controlling an automation extension for LinkedIn Easy Apply. Your goal is to fill and submit this form automatically.
You are given this form JSON:
${JSON.stringify(cleanForm)}

If this request includes retries (lastAction/lastFailure), use that to adjust the next actions. Always respond with valid JSON only, with this exact shape:
{ "actions": [ { "op": "fill|select|click|scroll|wait|submit", "selector": "", "value": "", "field": "" } ] }

Rules:
1) Use only double quotes for JSON.
2) If you cannot determine a selector, set selector to an empty string and use field label.
3) Keep no more than 14 actions.
4) Use action ordering: fill fields -> scroll -> wait -> click next -> wait -> submit.
5) For next buttons use these selectors (if visible): button[aria-label="Continue"], button[aria-label="Next"], button[data-test-modal-primary-btn], button[aria-label="Submit application"], button[aria-label="Apply"], button[type="submit"], button.artdeco-button--primary, button[data-easy-apply-next-button], footer button, .jobs-easy-apply-footer__actions button.
6) For scrolling, use {"op":"scroll","top":400}. For waiting, use {"op":"wait","ms":250}.

Example:
{"actions":[{"op":"fill","field":"First name","selector":"input#single-line-text-form-component-formElement-urn-li-jobs-applyformcommon-easyApplyFormElement-4378271159-26357487740-text","value":"John"},{"op":"fill","field":"Last name","selector":"input#single-line-text-form-component-formElement-urn-li-jobs-applyformcommon-easyApplyFormElement-4378271159-26357487724-text","value":"Doe"},{"op":"select","field":"Phone country code","selector":"select#text-entity-list-form-component-formElement-urn-li-jobs-applyformcommon-easyApplyFormElement-4378271159-26357487732-phoneNumber-country","value":"India (+91)"},{"op":"fill","field":"Mobile phone number","selector":"input#single-line-text-form-component-formElement-urn-li-jobs-applyformcommon-easyApplyFormElement-4378271159-26357487732-phoneNumber-nationalNumber","value":"9876543210"},{"op":"select","field":"Email address","selector":"select#text-entity-list-form-component-formElement-urn-li-jobs-applyformcommon-easyApplyFormElement-4378271159-26357487716-multipleChoice","value":"hgouda244@gmail.com"},{"op":"fill","field":"Location (city)","selector":"input#single-typeahead-entity-form-component-formElement-urn-li-jobs-applyformcommon-easyApplyFormElement-4378271159-26357487708-location-GEO-LOCATION","value":"Bengaluru"},{"op":"click","selector":"button[aria-label=\"Continue\"]"}]}
`.trim();

    try {
      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${this.getGroqKey()}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "mixtral-8x7b-32768",
          messages: [
            {
              role: "system",
              content:
                "You are an automation action generator. Output only valid JSON with a top-level object containing actions. Do not include extra text.",
            },
            { role: "user", content: userMessage },
          ],
        }),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.statusText}`);
      }

      const data = await response.json();
      const text = data.choices?.[0]?.message?.content || "";
      const parsed = this.parseJsonFromResponse(text);

      // Cache the response
      this.lastCache = { key: cacheKey, response: parsed, time: Date.now() };

      return parsed;
    } catch (err: any) {
      console.error("Failed to generate AI actions:", err);
      // Return fallback actions
      return {
        actions: [
          { op: "scroll", top: 400 },
          { op: "wait", ms: 500 },
          { op: "click", selector: "button[aria-label='Continue']" },
          { op: "wait", ms: 500 },
          { op: "click", selector: "button[aria-label='Submit application']" },
        ],
      };
    }
  }

  /**
   * Compare job description with user skills
   */
  async compareJobDesc(userInfo: any, jobInfo: any): Promise<JobMatchResponse> {
    try {
      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${this.getGroqKey()}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "mixtral-8x7b-32768",
          messages: [
            {
              role: "system",
              content: `
You are expert in matching job description with user skills.
You will be given job description and user information.
Respond with a valid JSON object with this exact structure:
{
  "matching": "29%",
  "skills_matched": ["skill1", "skill2"],
  "skills_not_matched": ["skill3", "skill4"],
  "eligibility_status": "eligible",
  "salary": "50000",
  "experience": "1 year"
}
Only output the JSON, no other text.
              `.trim(),
            },
            {
              role: "user",
              content: `User information: ${JSON.stringify(userInfo)}\n\nJob information: ${JSON.stringify(jobInfo)}`,
            },
          ],
        }),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.statusText}`);
      }

      const data = await response.json();
      const text = data.choices?.[0]?.message?.content || "";
      const parsed = this.parseJsonFromResponse(text);

      return parsed as JobMatchResponse;
    } catch (err) {
      console.error("Job matching error:", err);
      return {
        matching: "0%",
        skills_matched: [],
        skills_not_matched: [],
        eligibility_status: "not_eligible",
        salary: "0",
        experience: "Unknown",
      };
    }
  }

  /**
   * Chat with Groq about job matching or other AI tasks
   */
  async chatGroq(message: string, aiType: string = "general"): Promise<string> {
    try {
      const prompts: Record<string, string> = {
        general: "You are a helpful AI assistant.",
        job_matching: "You are an expert in matching job descriptions with user skills.",
        webpage_tracking: this.systemPrompt,
      };

      const systemPrompt = prompts[aiType] || prompts.general;

      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${this.getGroqKey()}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "mixtral-8x7b-32768",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: message },
          ],
        }),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.statusText}`);
      }

      const data = await response.json();
      return data.choices?.[0]?.message?.content || "";
    } catch (err) {
      console.error("Groq chat error:", err);
      return "";
    }
  }

  /**
   * Parse JSON from AI response
   */
  private parseJsonFromResponse(text: string): any {
    if (typeof text !== "string" || text.trim().length === 0) {
      throw new Error("Empty response");
    }

    const trimmed = text.trim();
    try {
      return JSON.parse(trimmed);
    } catch {
      // Fallback: attempt to extract first balanced JSON object
      let stack = 0;
      let start = -1;
      for (let i = 0; i < trimmed.length; i++) {
        const ch = trimmed[i];
        if (ch === "{") {
          if (stack === 0) start = i;
          stack += 1;
        } else if (ch === "}") {
          stack -= 1;
          if (stack === 0 && start !== -1) {
            const jsonText = trimmed.slice(start, i + 1);
            try {
              return JSON.parse(jsonText);
            } catch {
              // continue trying until we find parsable region
            }
          }
        }
      }
      throw new Error("Could not parse JSON from response");
    }
  }
}

export const aiService = new AiService();
