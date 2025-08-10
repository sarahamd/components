import express, { urlencoded } from "express";
import session from "express-session";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import dbConnect from "./config/dbConnect.js";
// import router from "./routes/authRoutes.js";
import notificationRoutes from "./routes/notificationRoutes.js";
import "./config/passportConfig.js";
import http from "http";
import { Server } from "socket.io";
import passport from "passport";

dotenv.config();
dbConnect();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: ["http://localhost:3000"],
    credentials: true,
  },
});

// Middlewares
app.use(express.json({ limit: "100mb" }));
app.use(urlencoded({ limit: "100mb", extended: true }));
// app.use(cors({
//   origin: ["http://localhost:3000"],
//   credentials: true,
//   methods: ["GET", "POST", "PUT", "DELETE"],
// }));
app.use(cors())
// app.use(
//   session({
//     secret: process.env.SECRET_KEY,
//     resave: false,
//     saveUninitialized: false,
//     cookie: { secure: false, maxAge: 60000 * 60 },
//   })
// );

// app.use(passport.initialize());
// app.use(passport.session());

// Routes
// app.use("/", router);
app.use("/notification", notificationRoutes(io))
console.log("process.env.Notif_MONGOOSE",process.env.Notif_MONGOOSE);
// MongoDB connection
mongoose
  .connect(process.env.Notif_MONGOOSE)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error(err));

// Socket.io
io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("joinRoom", (userId) => {
    socket.join(userId);
    console.log(`User ${userId} joined their room`);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

// Start server
const PORT = process.env.PORT || 7002;
server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
