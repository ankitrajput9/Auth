const { default: mongoose } = require("mongoose")

const DBconnect = async () => {
    try {
        let res = await mongoose.connect("mongodb://0.0.0.0/task")

        if (res) {
            console.log("DB is connected")
        }

    } catch (error) {
        console.log("error in db Connection")

    }
}
module.exports= DBconnect