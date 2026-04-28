"use client";

import { io } from "socket.io-client";

let socket;

export const getSocket = () => {
  if (!socket) {
    // Connexion au même domaine/port que l'app Next.js
    socket = io({
      // Pas besoin de spécifier l'URL, ça utilise automatiquement window.location
      transports: ["websocket", "polling"],
    });

    socket.on("connect", () => {
      console.log("✅ Connecté au serveur Socket.IO");
    });

    socket.on("connect_error", (error) => {
      console.error("❌ Erreur de connexion:", error);
    });
  }
  return socket;
};