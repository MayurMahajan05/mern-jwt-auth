//we are basically extracting token from cookie and putting it onto the req body.

import jwt from "jsonwebtoken";
import 'dotenv/config'
import '../index.js'

const userAuth = async (req, res, next) => {

    const { token } = req.cookies; //destructuting

    try {

        const tokenDecode = jwt.verify(token, process.env.JWT_SECRET_KEY);
        if (tokenDecode.id) {
            req.user = { id: tokenDecode.id };
        } else {
            return res.json({ success: false, message: "Not Authorized... Login again..! " })
        }
        next();

    } catch (error) {
        return res.json({ success: false, message: error.message })
    }

}

export default userAuth