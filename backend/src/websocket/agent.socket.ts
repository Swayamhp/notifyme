export default function setupAgentSocket(wss: any) {

  wss.on("connection", (ws: any, req: any) => {

    console.log("Extension connected");

    ws.on("message", (msg: any) => {

      const data = JSON.parse(msg.toString());

      console.log("Message from extension:", data);

      ws.send(JSON.stringify({
        type: "BACKEND_CONNECTED"
      }));
      setTimeout(() => {
        ws.send(JSON.stringify({
          action: "TEST_CLICK"
        }));
      }, 5000);

    });

  });

}