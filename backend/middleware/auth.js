import jwt from "jsonwebtoken"

const authentication = async (req, res, next) => {
try{
    const token = req.headers.authorization || '';
    if(!token) throw new Error('Token is not provided');
    const getToken = token.split(' ')[1];
    const isValidToken = jwt.verify(getToken, 'user@123');
    if (!isValidToken) throw new Error('Token is not valid!');
    req.userId = isValidToken.userId;
    next();

    }catch (error){
        return res.status(500).json({
            message: error.message,
            status: 500,
        });
    }
};

export default authentication;