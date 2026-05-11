import { Router } from "express";
import adminRoutes from "../routers/adminRoutes.js";
import driverRoutes from "../routers/driverRoutes.js";
import userRoutes from "../routers/userRoutes.js";
import rideRoutes from "../routers/rideRoutes.js";

const routers = Router();

routers.use('/admin', adminRoutes);
routers.use('/driver', driverRoutes);
routers.use('/user', userRoutes)
routers.use('/api/rides', rideRoutes)





