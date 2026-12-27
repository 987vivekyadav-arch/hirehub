import jwt from "jsonwebtoken";

function verify(req, res, next) {

    const auth = req.headers.authorization;

    if (!auth) {
        return res.status(401).json({
            message: "Token missing"
        });
    }

    const token = auth.split(" ")[1];

    if (!token) {
        return res.status(401).json({
            message: "Token missing"
        });
    }

    try {

        const decoded = jwt.verify(token, "secret");

        console.log("TOKEN USER ID:", decoded.userid);
        console.log("TOKEN STATUS:", decoded.status);

        req.userid = decoded.userid;
        req.status = decoded.status;

        next();

    }
    catch(error) {

        return res.status(401).json({
            message: "Invalid token"
        });

    }

}

export default verify;