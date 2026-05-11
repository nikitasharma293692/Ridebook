import mongoose, { model } from "mongoose";

const AdminSchema = new  mongoose.Schema({
    username: String,
    password: String,
}, {timestamps: true});

const Admin= model('Admin', AdminSchema);

export default Admin;

