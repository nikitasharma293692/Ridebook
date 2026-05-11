import mongoose, { model } from "mongoose";

const DriverSchema = new mongoose.Schema(
  {
    id: String,
    name:String,
    name: String,
    car:String,
    numberPlate: String,
    zone: String,
    availability: {type: String, default:"Available"},
    
  },{ timestamps: true }
);

const Driver= model("Driver", DriverSchema);

export default Driver;