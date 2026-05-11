import { Router } from "express";
import * as Driver from "../controllers/dashboard/driver/index.js";

const driverRoutes = Router();

driverRoutes.get('/' ,  Driver.getAllDriver);;


driverRoutes.post('/create' , Driver.createDriver);




export default driverRoutes;