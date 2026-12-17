import crypto from "crypto";

export const checkLogin = (req, res, next) => {
  if (req.session.user) {
    return next();
  } else {
    return res.redirect("/login");
  }
};

export const checkAdmin = (req, res, next) => {
  if (!req.session.user) {
    return res.redirect("/login");
  }

  if (req.session.user.role !== "admin") {
    return res
      .status(403)
      .render("error", { message: "ليس لديك صلاحية لدخول هذه الصفحة." });
  }

  next();
};

export const formToken = (req) => {
  if (!req.session.formToken) {
    req.session.formToken = crypto.randomBytes(16).toString("hex");
  }

  return req.session.formToken;
};

export const checkFormToken = (req, res, next) => {
  const sent = req.body && req.body._token;

  if (!sent) return next();
  if (sent === req.session.formToken) return next();

  return res.status(403).render("error", {
    message: "رمز النموذج غير صالح، حدّث الصفحة وحاول مرة أخرى.",
  });
};