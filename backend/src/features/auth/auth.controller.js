const UserModel = require("../../models/user.model");
const sendMail = require("../../services/mail.service");
const asyncHandler = require("../../utils/asyncHandler");
const customError = require("../../utils/errorHandler");

const registerController = asyncHandler(async(req,res,)=>{

    let {name,email,password} = req.body
    if(!name||!email||!password) throw new customError("all fields required",400)

        const existingUser = await UserModel.findOne({email})
        if(existingUser) throw new customError("user already exist",400)

    const newUser =  await UserModel.create({
        name,
        email,
        password,
        isVerified:false
    })

    const token = newUser.generateJWT()
    // console.log(token)
    // res.cookie("token",token)


  const verificationLink = `${process.env.CLIENT_URL}/verify-email?token=${token}`

await sendMail(
    email,
    "Verify your email",
    `
    <h2>Email Verification</h2>
    <p>Click the button below to verify your email</p>
    <a href="${verificationLink}">
      Verify Email
    </a>
    `
  )



    return res.status(201).json({
        message:"user register",
        success:true,
        user:newUser
    })

})

const loginController = asyncHandler(async(req,res,)=>{
    const {email,password}= req.body
if(!email||!password) throw new customError("email or password required",400)

const user = await UserModel.findOne({email})
if(!user) throw new customError("user not found ",404)

const compare = await user.comparePassword(password)
if(!compare) throw new customError("invalid credentials",400)

const token = user.generateJWT()
res.cookie("token",token)

return res.status(200).json({
    message:"user logedin",
    success:true,
    user
})

})

const verifyEmailController = asyncHandler(async(req,res,)=>{
    const {token} = req.query
    
    const decoded = jwt.verify(token,process.env.JWT_SECRET)
    const user = await UserModel.findById(decoded.id)
    if(!user) throw new customError("user not found",404)

    user.isVerified = true
    await user.save()

    return res.status(200).json({
        message:"email verified",
        success:true
    })
})


module.exports={
    registerController,
    loginController,
    verifyEmailController
}