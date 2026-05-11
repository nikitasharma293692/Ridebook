import Ride from "../../../models/rideSchema.js";

export const createRide = async (req, res) => {
  try {
    const newRide = await Ride.create(req.body);
    res.status(201).json(newRide);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};