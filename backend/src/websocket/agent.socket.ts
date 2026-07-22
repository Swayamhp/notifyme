import { aiService } from "../services/ai.service";

async function generateActionsWithRetry(formDetails: any, retryCount = 0): Promise<any> {
  const maxRetries = 3;
  try {
    return await aiService.generateEasyApplyActions(formDetails);
  } catch (err: any) {
    if (err.status === 429 && retryCount < maxRetries) {
      const retryAfter = parseInt(err.headers?.['retry-after'] || '5') * 1000;
      const delay = Math.min(retryAfter, 30000); // Max 30 seconds
      console.log(`Rate limited, retrying in ${delay}ms (attempt ${retryCount + 1}/${maxRetries})`);
      await new Promise(resolve => setTimeout(resolve, delay));
      return generateActionsWithRetry(formDetails, retryCount + 1);
    }
    throw err;
  }
}

export default function setupAgentSocket(wss: any) {
  wss.on("connection", (ws: any, req: any) => {
    console.log("Extension connected");

    ws.on("message", async (msg: any) => {
      let data;
      try {
        data = JSON.parse(msg.toString());
      } catch (err) {
        console.error("Invalid JSON from extension", err, msg.toString());
        return;
      }

      console.log("Message from extension:", data);

      if (data.type === "EXTENSION_CONNECTED") {
        ws.send(JSON.stringify({ type: "BACKEND_CONNECTED" }));
        return;
      }

      if (data.type === "EASY_APPLY_FORM_DETAILS") {
        try {
          const formDetails = data.formDetails;
          ws.lastFormDetails = {
            url: formDetails?.url || "",
            stepTitle: formDetails?.stepTitle || "",
            fields: (formDetails?.fields || []).map((f: any) => ({
              name: f.name || f.id || "",
              label: f.label || f.name || "",
              selector: f.selector || "",
              type: f.type || "",
              value: f.value || ""
            }))
          };

          const aiResponse = await generateActionsWithRetry(ws.lastFormDetails);
          let actions = aiResponse?.actions || [];
          if (!actions.length) {
            actions = [
              { op: "scroll", top: 400 },
              { op: "wait", ms: 250 },
              { op: "click", selector: "button[aria-label='Continue']" },
              { op: "wait", ms: 250 },
              { op: "click", selector: "button[aria-label='Submit application']" }
            ];
          }
          ws.send(JSON.stringify({ type: "AI_FORM_ACTION", actions }));
          return;
        } catch (err) {
          console.error("Error generating easy apply actions", err);
          ws.send(JSON.stringify({ type: "AI_FORM_ACTION", actions: [] }));
          return;
        }
      }

      if (data.type === "ACTION_RESULT") {
        try {
          const lastState = data.state || {};
          const lastAction = data.action || {};
          const success = data.success;

          if (!success && ws.lastFormDetails) {
            // Include step and result for better retry reasoning
            const retryDetails = {
              ...ws.lastFormDetails,
              lastAction,
              lastState,
              lastFailure: data.reason || "Action failed"
            };
            const aiResponse = await generateActionsWithRetry(retryDetails);
            let actions = aiResponse?.actions || [];
            if (!actions.length) {
              actions = [
                { op: "scroll", top: 400 },
                { op: "wait", ms: 250 },
                { op: "click", selector: "button[aria-label='Continue']" },
                { op: "wait", ms: 250 },
                { op: "click", selector: "button[aria-label='Submit application']" }
              ];
            }
            ws.send(JSON.stringify({ type: "AI_FORM_ACTION", actions }));
            return;
          }
          // If success, we can optionally confirm complete
          ws.send(JSON.stringify({ type: "AI_STATUS", status: success ? "OK" : "FAIL", detail: data.reason || "" }));
          return;
        } catch (err) {
          console.error("Error handling action result", err);
          ws.send(JSON.stringify({ type: "AI_FORM_ACTION", actions: [] }));
          return;
        }
      }

      if (data.type === "PAGE_DATA") {
        try {
          const pageData = data.data;
          // For now we can return a default command to instruct that page data is received.
          ws.send(JSON.stringify({ type: "AI_RESPONSE", text: "Page data received. Send EASY_APPLY_FORM_DETAILS for actions." }));
          return;
        } catch (err) {
          console.error("Error handling PAGE_DATA", err);
          ws.send(JSON.stringify({ type: "AI_RESPONSE", text: "Page data processing failed." }));
          return;
        }
      }

      if (data.action === "TEST_CLICK") {
        ws.send(JSON.stringify({ action: "TEST_CLICK" }));
        return;
      }

      // default echo for unknown types
      ws.send(JSON.stringify({ type: "BACKEND_ECHO", data }));
    });

    ws.on("close", (code: number, reason: Buffer) => {
      console.log("Extension disconnected", code, reason.toString());
    });

    ws.on("error", (err: any) => {
      console.error("WebSocket error:", err);
    });
  });
}
