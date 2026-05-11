import Driver from "../../../models/driverSchema.js";


const getAllDriver = async (req, res) => {
    const getDrivers = await Driver.find({});
    return res.status(200).json({
        drivers: getDrivers
    });
};

export default getAllDriver ;