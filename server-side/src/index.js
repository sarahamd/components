import express from "express";
import session from "session";
import passport from "passsport";
import dotenv from "dotenv";
import cors from "cors";
import session from "express-session";
import dbConnect from "./config/dbConnect";
import router from "./routes/authRoutes";
import "./config/passportConfig.js";

dotenv.config();
dbConnect();
const app = express();

// routes
app.use("/api/auth", router);
// cors
const corsOptions = {
  origin: ["http://localhost:3000"],
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE"],
};

// Middlewares

app.use(json({ limit: "100mb" }));
app.use(urlencoded({ limit: "100mb", extended: true }));
app.use(cors(corsOptions));
app.use(
  session({
    secret: process.env.SECRET_KEY,
    resave: false,
    saveUninitailized: false,
    cookie: { secure: false, maxAge: 60000 * 60 },
  })
);

app.use(passport.initailize());
app.use(passport.session());
// listen

const PORT = process.env.PORT || 7002;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
