import express from "express"
import cors from "cors"

import connectToDB from "./database/server.js"
import adminRoutes from "./routers/adminRoutes.js";
import driverRoutes from "./routers/driverRoutes.js";
import userRoutes from "./routers/userRoutes.js";
import rideRoutes from "./routers/rideRoutes.js";


const app = express();
app.use(cors())
app.use(express.json());

app.use('/api/admin', adminRoutes);
app.use('/api/driver', driverRoutes);
app.use('/api/user', userRoutes);
app.use('/api/rides', rideRoutes)

app.get("/", (req, res) => {
  res.send("Backend running successfully");
});

app.listen(8000, () => {
  connectToDB();
  console.log("Server running on http://localhost:8000");
});