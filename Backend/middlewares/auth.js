const { verifyJWT } = require("../utils/generateToken");

const verifyUser = async (req, res, next) => {
    try {
        let token = req.headers.authorization.split(" ")[1];
        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Please Sign in"
            });
        }

        let user = await verifyJWT(token);
        if (!user) {
            res.status(400)({
                success: false,
                message: "Please Sign in"
            });
        }
        req.user = user.payload.id;
        next();
    } catch (err) {
        res.status(400)({
            success: false,
            message: "Token missing"
        });
    }

}

module.exports = verifyUser;