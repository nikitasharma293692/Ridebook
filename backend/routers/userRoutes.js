import { Router } from "express";
import getAllUsers, * as User from "../controllers/dashboard/user/get.js";
import authentication from "../Middleware/auth.js";
import { createLoginUser, userLogin } from "../controllers/dashboard/user/userLogin.js";

const userRoutes = Router();
userRoutes.get('/' ,authentication, getAllUsers);

userRoutes.post('/login', userLogin)

userRoutes.post('/signup', createLoginUser)



export default userRoutes;

