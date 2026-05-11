import Admin from "../../../models/adminSchema.js"


const getAllAdmin = async (req, res) => {
    const getAdmins = await Admin.find({});
    return res.status(200).json({
        admins: getAdmins
    });
};

export default getAllAdmin ;