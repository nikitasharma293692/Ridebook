import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import Driver from "../../../models/driverSchema.js";


export const createLoginDriver = async (req, res) => {
  try {
    const { name, role, email, password } = req.body;

    const existingDriver = await Driver.findOne({ email });
    if (existingDriver) return res.status(400).json({ message: "Driver already exists" });

   
    const hashPassword = await bcrypt.hash(password, 10);
    
    const driver = await Driver.create({ name, role, email, password: hashPassword });

    return res.status(201).json({ message: "Driver created", userId: driver._id });
  } catch (error) {
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};


export const driverLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const driver = await User.findOne({ email });
    
    if (!driver) return res.status(404).json({ message: "Driver not found" });

    const isMatch = await bcrypt.compare(password, driver.password);
    if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign({ userId: driver._id }, process.env.JWT_SECRET || 'fallback_key', { expiresIn: '3h' });

    return res.status(200).json({
      user: { name: driver.name, email: driver.email, role: driver.role },
      token: `Bearer ${token}`
    });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};