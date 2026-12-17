import bcrypt from "bcryptjs";
import { User } from "../models/index.js";
import Validator from "../utils/Validator.js";

export const ensureAdmin = async () => {
  const exists = await User.findOne({ where: { email: "admin@wasl.com" } });
  if (!exists) {
    await User.create({
      name: "Admin",
      email: "admin@wasl.com",
      password: bcrypt.hashSync("Admin123", 10),
      role: "admin",
    });
  }
};
export const register = async (req, res, next) => {
try {
const { name, email, password, confirmPassword } = req.body;

const nameValidator = new Validator(name);
nameValidator.isRequired();

const emailValidator = new Validator(email);
emailValidator.isRequired();
emailValidator.isEmail();

const passwordValidator = new Validator(password);
passwordValidator.isRequired();

const confirmValidator = new Validator(password);
confirmValidator.matches(confirmPassword);

const errors = [
  ...nameValidator.getErrors(),
  ...emailValidator.getErrors(),
  ...passwordValidator.getErrors(),
  ...confirmValidator.getErrors(),
];

if (errors.length > 0) {
  return res.status(400).render("error", {
    message: errors[0],
  });
}

const existing = await User.findOne({ where: { email } });

if (existing) {
  return res.status(400).render("error", {
    message: "هذا البريد الإلكتروني مسجل مسبقًا.",
  });
}

await User.create({
  name,
  email,
  password: bcrypt.hashSync(password, 10),
  role: "student",
});

res.redirect("/?login=true");
} catch (err) {
next(err);
}
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;const emailValidator = new Validator(email);
emailValidator.isRequired();
emailValidator.isEmail();

const passwordValidator = new Validator(password);
passwordValidator.isRequired();

const errors = [
  ...emailValidator.getErrors(),
  ...passwordValidator.getErrors()
];

if (errors.length > 0) {
  return res.status(400).render("error", {
    message: errors[0]
  });
}
    const user = await User.findOne({ where: { email } });

  const valid =
  user && bcrypt.compareSync(password, user.password);
    if (!valid) {
      return res.status(401).render("error", {
        message: "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
      });
    }

    req.session.loggedin = true;
    req.session.user = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    };
if (user.role === "admin") {
    return res.redirect("/admin/dashboard");
}

return res.redirect("/student/profile");
  } catch (err) {
    next(err);
  }
};

export const logout = (req, res, next) => {
  req.session.destroy((err) => {
    if (err) return next(err);
    res.clearCookie("connect.sid");
    res.redirect("/");
  });
};
