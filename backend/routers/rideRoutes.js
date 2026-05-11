import { Router } from "express";
import { getRides } from "../controllers/dashboard/ride/get.js";
import { createRide } from "../controllers/dashboard/ride/create.js";
import { updateRideStatus } from "../controllers/dashboard/ride/updatepatch.js";



const rideRoutes = Router();


rideRoutes.get('/', getRides);


rideRoutes.post('/',  createRide);


rideRoutes.patch('/update/:id',  updateRideStatus);

export default rideRoutes;