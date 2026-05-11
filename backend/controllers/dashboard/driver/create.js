import Driver from "../../../models/driverSchema.js";


export const createDriver = async (req, res) => {
  try {
  
    const { id, name, car, numberPlate, zone, availability, } = req.body;


    const newDriver = new Driver({ id, name, car, numberPlate, zone, availability, });

    await newDriver.save();

    res.status(201).json({
      message: "Driver created successfully",
      data: newDriver,
    });
  } catch (error) {
   
    console.error("Error creating driver:", error);
    res.status(500).json({ 
        message: "Error creating driver", 
        error: error.message 
    });
  }
};