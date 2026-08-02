import jwt from "jsonwebtoken";

const verifyToken = (req, res, next) => {

    const token = req.headers.authorization;

    if (!token) {
        return res.status(401).send({
            success: false,
            message: "Token not found"
        });
    }

    jwt.verify(token, "Google", (err, decoded) => {

        if (err) {
            return res.status(401).send({
                success: false,
                message: "Invalid Token"
            });
        }

        req.user = decoded;

        next();
    });

};

export default verifyToken;