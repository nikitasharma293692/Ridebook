import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import Admin from "../../../models/adminSchema.js";


export const createLoginAdmin = async (req, res) => {
  try {
    const { name, role, email, password } = req.body;

    const existingAdmin = await Admin.findOne({ email });
    if (existingAdmin) return res.status(400).json({ message: "Admin already exists" });

   
    const hashPassword = await bcrypt.hash(password, 10);
    
    const admin = await Admin.create({ name, role, email, password: hashPassword });

    return res.status(201).json({ message: "Admin created", userId: admin._id });
  } catch (error) {
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};


export const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const admin = await Admin.findOne({ email });
    
    if (!admin) return res.status(404).json({ message: "Admin not found" });

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign({ userId: admin._id }, process.env.JWT_SECRET || 'fallback_key', { expiresIn: '3h' });

    return res.status(200).json({
      user: { name: admin.name, email: admin.email, role: admin.role },
      token: `Bearer ${token}`
    });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};