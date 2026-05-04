import express from "express";
import bcrypt from "bcrypt";
import AppDataSource from "./config/data-source.js";

const app = express();
app.use(express.json());

// The route required by your assignment
app.post("/users", async (req, res) => {
  try {
    const { name, email, password, age } = req.body;

    // 1. Basic Validation
    if (!name || !email || !password) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const userRepository = AppDataSource.getRepository("User");

    // 2. Check if user exists
    const existingUser = await userRepository.findOneBy({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }

    // 3. Hash Password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 4. Create and Save
    const newUser = userRepository.create({
      name,
      email,
      password: hashedPassword,
      age
    });

    const savedUser = await userRepository.save(newUser);

    // 5. Response
    res.status(201).json({
      message: "User created successfully",
      user: {
        id: savedUser.id,
        name: savedUser.name,
        email: savedUser.email
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default app;