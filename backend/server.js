const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");
const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const messageRoutes = require("./routes/messageRoutes");

connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes);

const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" }
});

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("joinRoom", ({ sender, receiver }) => {
    const room = [sender, receiver].sort().join("_");
    socket.join(room);
  });

  socket.on("sendMessage", async (data) => {
    const Message = require("./models/Message");
    const room = [data.sender, data.receiver].sort().join("_");
    const msg = await Message.create(data);
    io.to(room).emit("receiveMessage", msg);
  });
});

server.listen(5000, () => {
  console.log("Server running on port 5000");
});
