const { createServer } = require("http");
const { parse } = require("url");
const next = require("next");
const { Server } = require("socket.io");

const dev = process.env.NODE_ENV !== "production";
const hostname = "localhost";
const port = 3000;

const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

let state = {
  teamA: "Team A",
  teamB: "Team B",
  scoreA: 0,
  scoreB: 0,
  bo3: false,
  score: false,
  game: "Counter-Strike",
  bracket: "Demi-Finale",
  showType: true,
};

app.prepare().then(() => {
  const httpServer = createServer(async (req, res) => {
    try {
      const parsedUrl = parse(req.url, true);
      await handle(req, res, parsedUrl);
    } catch (err) {
      console.error("Error:", req.url, err);
      res.statusCode = 500;
      res.end("internal server error");
    }
  });

  // Socket.IO sur le MÊME serveur HTTP
  const io = new Server(httpServer, {
    path: "/socket.io", // Chemin par défaut
  });

  io.on("connection", (socket) => {
    console.log("✅ Client connecté:", socket.id);

    socket.emit("update", state);

    socket.on("setState", (newState) => {
      state = { ...state, ...newState };
      console.log("📊 Mise à jour:", state);
      io.emit("update", state);
    });

    socket.on("disconnect", () => {
      console.log("⚠️ Client déconnecté:", socket.id);
    });
  });

  httpServer.listen(port, () => {
    console.log(`🚀 Serveur prêt sur http://${hostname}:${port}`);
  });
});
