const UserModel = require("../models/user.model");
const asyncHandler = require("../utils/asyncHandler");
const customError = require("../utils/errorHandler");
const jwt = require("jsonwebtoken")

const authMiddleware = asyncHandler(async (req, res, next) => {

    const { token } = req.cookies
    if (!token) throw new customError("token not found", 404)

    const verify = jwt.verify(token, process.env.JWT_SECRET)
if(!verify) throw new customError("unauthorized user",401)

    const user = await UserModel.findById(verify.id)

    req.user = user
    next()

})

module.exports= authMiddleware