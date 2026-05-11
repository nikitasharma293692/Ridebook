import { model, Schema } from "mongoose";

const RideSchema = new Schema({
    userName: String,
    pickup: String,
    dropoff: String,
    fare: Number,
    status: { type: String, default: "Requested" }, 
    payment: { type: String, default: "Pending" }, 
}, { timestamps: true });

const Ride = model('Ride', RideSchema);

export default Ride;