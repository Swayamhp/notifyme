import { WebSocketServer } from "ws";

const wss = new WebSocketServer({ port: 8080 });

wss.on("connection", (ws) => {
  console.log("Extension connected");

  ws.on("message", (message) => {
    console.log("Received:", message.toString());

    const response = {
      action: "connected",
      message: "Backend received data"
    };

    ws.send(JSON.stringify(response));
  });

  ws.on("close", () => {
    console.log("Extension disconnected");
  });
});