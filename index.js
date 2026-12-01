import express from "express";
import http from "http";
import { Server } from "socket.io";
const app = express();

const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: ["http://localhost:5173",
                  "https://chatterzappp.netlify.app/"
        ],
        credentials: true,
        methods: ["GET", "POST"]
    }
});

io.on("connection", (socket) => {
    console.log("User connected:", socket.id);
    socket.on("join", (roomId) => {
        socket.join(roomId);
    });
    socket.on("leave", (roomId) => {
        socket.leave(roomId);
    });
    socket.on("send", (send) => {
        io.to(send.room).emit("receive_message", send);
    });
});

const PORT = process.env.PORT || 3001;

server.listen(PORT, "0.0.0.0",() => {
    console.log(`Server is running on port ${PORT}`);
});