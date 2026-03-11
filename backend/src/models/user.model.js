const { default: mongoose } = require("mongoose");
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

const userSchema = new mongoose.Schema({
    name: {
        type: String,
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },

    isVerified: Boolean

}, { timestamps: true })


userSchema.pre("save", async function (next) {
    this.password = await bcrypt.hash(this.password, 10)
   return 
})

userSchema.methods.generateJWT = async function () {
    return jwt.sign({ id: this._id }, process.env.JWT_SECRET, { expiresIn: "12h" })
}

userSchema.methods.comparePassword = async function (enteredpass) {
    return await bcrypt.compare(enteredpass, this.password)

}
const UserModel = mongoose.model("user", userSchema)

module.exports = UserModel