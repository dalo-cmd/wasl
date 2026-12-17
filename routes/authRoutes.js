import express from "express";
import {
  login,
  register,
  logout,
} from "../controllers/authController.js";

const router = express.Router();

router.get("/login", (req, res) => res.redirect("/?login=true"));
router.post("/login", login);
router.post("/register", register);
router.post("/logout", logout);
router.get("/logout", logout);

router.get("/set-pref/:category", (req, res) => {
  res.cookie("wasl_pref", req.params.category, {
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
  res.redirect("/");
});

router.get("/clear-pref", (req, res) => {
  res.clearCookie("wasl_pref");
  res.redirect("/");
});

export default router;