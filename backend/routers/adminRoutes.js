import { Router } from "express";
import authentication from "../middleware/auth.js";
import getAllAdmin from "../controllers/dashboard/admin/get.js";
import { adminLogin, createLoginAdmin } from "../controllers/dashboard/admin/adminLogin.js";


const adminRoutes = Router();

adminRoutes.get('/' ,authentication, getAllAdmin);

adminRoutes.post('/login', adminLogin)

adminRoutes.post('/signup', createLoginAdmin)


export default adminRoutes;