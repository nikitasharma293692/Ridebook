import Ride from "../../../models/rideSchema.js";

export const updateRideStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const updatedRide = await Ride.findByIdAndUpdate(
      req.params.id, 
      { status }, 
      { new: true }
    );
    res.status(200).json(updatedRide);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};