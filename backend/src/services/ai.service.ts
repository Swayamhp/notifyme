import Groq from "groq-sdk";
import { groq } from "../config/llm";
import AiPrompt from "../utils/aiPrompts";

export class AiService {
  private systemPrompt = `
You are a webpage tracking assistant. You will receive raw text extracted from a webpage.
Your job is to identify what meaningful elements can be tracked over time such as prices,
ratings, product names, stock status, dates, counts, metrics, or other measurable values.
Explain what can be tracked, why it is trackable, and how often it may change.
Do not summarize the page; only focus on discoverable tracking signals.
  `.trim();

  async chat(message: string): Promise<string> {
    const completion = await groq.chat.completions.create({
      model: "openai/gpt-oss-20b",
      messages: [
        { role: "system", content: this.systemPrompt },
        { role: "user", content: message }
      ]
    });
    return completion.choices[0]?.message?.content || "";
  }

  async generateEasyApplyActions(formDetails: any): Promise<any> {
    // Check if we have a cached response to avoid rate limits
    const cacheKey = JSON.stringify(formDetails);
    if (this.lastCache && this.lastCache.key === cacheKey && Date.now() - this.lastCache.time < 30000) {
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
        value: f.value || ""
      }))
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
      const completion = await groq.chat.completions.create({
        model: "openai/gpt-oss-20b",
        messages: [
          { role: "system", content: "You are an automation action generator. Output only valid JSON with a top-level object containing actions. Do not include extra text." },
          { role: "user", content: userMessage }
        ]
      });

      const text = completion.choices[0]?.message?.content || "";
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
          { op: "click", selector: "button[aria-label='Submit application']" }
        ]
      };
    }
  }

  private lastCache: { key: string; response: any; time: number } | null = null;

  private parseJsonFromResponse(text: string): any {
    // Most outputs should be valid JSON directly.
    if (typeof text !== 'string' || text.trim().length === 0) {
      throw new Error('Empty response');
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
        if (ch === '{') {
          if (stack === 0) start = i;
          stack += 1;
        } else if (ch === '}') {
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
      throw new Error('Could not parse JSON from response');
    }
  }

  async chat_groq(userInfo: any, jobInfo: any, ai_type: string): Promise<string> {
    let chatCompletion;
    if (ai_type === "job_matching") {
      chatCompletion = await aiCompareJobDesc(userInfo, jobInfo);
    } else {
      chatCompletion = await getGroqChatCompletion(userInfo, ai_type);
    }
    console.log(chatCompletion.choices[0]?.message?.content || "");
    return chatCompletion.choices[0]?.message?.content || "";
  }
}

const prompts = new AiPrompt();

async function getGroqChatCompletion(message: string, ai_type: string) {
  return groq.chat.completions.create({
    messages: [
      {
        role: "system",
        content: prompts.getPrompt(ai_type)
      },
      {
        role: "user",
        content: message,
      },
    ],
    model: "openai/gpt-oss-20b",
  });
}

async function aiCompareJobDesc(userInfo: any, jobInfo: any) {
  return groq.chat.completions.create({
    messages: [
      {
        role: "system",
        content: `
        You are expert in matching job description with user skills , 
        you will be given job description and user information 
        where you need to give like this object
        {
          matching: "29%",  // percentage of matching
          skills_matched: [],  // skills matched
          skills_not_matched: [],  // skills not matched
          eligibility_status: "eligible",  // eligible or not
          salary: "50000",  // salary
          experience: "1 year"  // experience
       }`
      },
      {
        role: "user",
        content: `This is user information ${JSON.stringify(userInfo)} and this is job information ${JSON.stringify(jobInfo)}`
      }
    ],
    model: "openai/gpt-oss-20b"
  });
}

export const aiService = new AiService();
