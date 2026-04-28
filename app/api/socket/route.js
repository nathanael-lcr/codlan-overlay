import { Server } from "socket.io";

export async function GET(req) {
  if (!global.io) {
    console.log("Starting Socket.IO server...");

    global.state = {
      teamA: "Team A",
      teamB: "Team B",
      scoreA: 0,
      scoreB: 0
    };

    global.io = new Server({
      cors: {
        origin: "*"
      }
    });

    global.io.on("connection", (socket) => {
      socket.emit("update", global.state);

      socket.on("setState", (newState) => {
        global.state = { ...global.state, ...newState };
        global.io.emit("update", global.state);
      });
    });

    // hack pour attacher au serveur Next
    global.io.attach(req.socket.server);
  }

  return new Response("Socket running");
}