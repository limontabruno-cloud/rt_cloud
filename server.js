import { WebSocketServer } from "ws";
import fs from "fs";
import https from "https";

const server = https.createServer({
  cert: fs.readFileSync("./certs/cert.pem"),
  key: fs.readFileSync("./certs/key.pem"),
});

const wss = new WebSocketServer({ server });

wss.on("connection", ws => {
  console.log("Client connected");
  ws.on("message", msg => {
    console.log("Received:", msg.toString());
    wss.clients.forEach(client => {
      if (client.readyState === 1) client.send(msg);
    });
  });
});

server.listen(8080, () => console.log("WSS Online"));
