import User from "../../../models/userSchema.js";


const getAllUsers = async (req, res) => {
    const getUsers = await User.find({});
    return res.status(200).json({
        users: getUsers
    });
};

export default getAllUsers ;