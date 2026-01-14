// seeds/adminSeeder.js

import User from "../models/User.js";
import bcrypt from "bcrypt";

const seedAdmin = async () => {
  try {
    const userAdminExist = await User.findOne({ role: "ADMIN" });

    if (userAdminExist) {
      console.log("Admin already exists");
      return;  // stop here
    }

    const hashedPassword = await bcrypt.hash("admin@123", 10);

    await User.create({
      fullname: "adminnn",
      email: "adminnn@example.com",
      password: hashedPassword,
      role: "ADMIN",
    });

    console.log("Admin seeded successfully!");
  } catch (error) {
    console.log("Error Occurred:", error.message);
  }
};

export default seedAdmin;