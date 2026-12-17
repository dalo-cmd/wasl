import express from "express";
import session from "express-session";
import cookieParser from "cookie-parser";
import path from "path";
import { fileURLToPath } from "url";
import apiRoutes from "./routes/apiRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import createAdminRoutes from "./routes/adminRoutes.js";
import createEventRoutes from "./routes/eventRoutes.js";
import createStudentRoutes from "./routes/studentRoutes.js";
import { logger } from "./middleware/logger.js";
import { errorHandler } from "./middleware/errorHandler.js";
import * as authMiddleware from "./middleware/auth.js";

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));
app.use(logger);

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());

app.use((req, res, next) => {
  res.locals.pref = req.cookies.wasl_pref || "all";
  next();
});

app.use(
  session({
    secret: "wasl-secret-key",
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 1000 * 60 * 60, httpOnly: true },
  })
);

app.use((req, res, next) => {
  res.locals.currentUser = req.session.user || null;
  next();
});

const access = {
  checkLogin: authMiddleware.checkLogin,
  checkAdmin: authMiddleware.checkAdmin,
  checkFormToken: authMiddleware.checkFormToken,
  formToken: authMiddleware.formToken,
};

app.use("/", authRoutes);

app.use("/api", apiRoutes);
app.use("/admin", createAdminRoutes(access));
app.use("/student", createStudentRoutes(access));
app.use("/", createEventRoutes(access));

app.use((req, res) => {
  res.status(404).render("error", {
    message: "الصفحة التي تبحث عنها غير موجودة.",
  });
});

app.use(errorHandler);

const server = app.listen(3000, "127.0.0.1", () => {
  console.log("WASL is running on http://localhost:3000");
});

server.on("error", (error) => {
  console.error("Server Error:", error);
});