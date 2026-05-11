import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import User from "../../../models/userSchema.js";


export const createLoginUser = async (req, res) => {
  try {
    const { name, role, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "User already exists" });

   
    const hashPassword = await bcrypt.hash(password, 10);
    
    const user = await User.create({ name, role, email, password: hashPassword });

    return res.status(201).json({ message: "User created", userId: user._id });
  } catch (error) {
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};


export const userLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    
    if (!user) return res.status(404).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET || 'fallback_key', { expiresIn: '3h' });

    return res.status(200).json({
      user: { name: user.name, email: user.email, role: user.role },
      token: `Bearer ${token}`
    });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};