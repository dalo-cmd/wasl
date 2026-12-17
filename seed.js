import bcrypt from "bcryptjs";
import { sequelize, User, Club, Event, Registration } from "./models/index.js";
import catalog from "./config/eventCatalog.json" with { type: "json" };

async function seed() {
try {
await sequelize.sync({ force: true });

const users = await User.bulkCreate([
  {
    name: "Admin",
    email: "admin@wasl.com",
    password: bcrypt.hashSync("Admin123", 10),
    role: "admin",
  },
  {
    name: "Sara Ahmed",
    email: "sara@wasl.edu.sa",
    password: bcrypt.hashSync("password123", 10),
    role: "leader",
  },
  {
    name: "Ghadi Saleh",
    email: "ghadi@wasl.edu.sa",
    password: bcrypt.hashSync("password123", 10),
    role: "student",
  },
  {
    name: "Noura Khalid",
    email: "noura@wasl.edu.sa",
    password: bcrypt.hashSync("password123", 10),
    role: "student",
  },
]);

const clubs = await Club.bulkCreate([
  {
    name: "Tech & Innovation Club",
    description: "Student club for coding, web apps, and tech workshops.",
    leader_id: users[1].id,
  },
  {
    name: "Cultural & Media Club",
    description: "Student club for events, photography, and media.",
    leader_id: users[1].id,
  },
]);

const events = await Event.bulkCreate(
  catalog.map((event) => ({
    ...event,
    club_id: clubs[event.category === "technical" ? 0 : 1].id,
  }))
);

const programming = events.find(
  (event) =>
    event.category === "technical" &&
    event.image === "/images/programming.png"
);

const photography = events.find(
  (event) => event.image === "/images/photography.png"
);

await Registration.bulkCreate([
  {
    user_id: users[2].id,
    event_id: programming.id,
    status: "registered",
  },
  {
    user_id: users[3].id,
    event_id: photography.id,
    status: "registered",
  },
]);

console.log("Seed data inserted successfully.");
} catch (err) {
console.error("Error seeding database:", err);
} finally {
await sequelize.close();
}
}

seed();