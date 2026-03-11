const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    service:"gmail",
    auth:{
        user:process.env.EMAIL_USER,
        pass:process.env.EMAIL_PASS
    }
})

const sendMail = async (to, subject, text) => {
const options={
    to,
    subject,
    text
}
return await transporter.sendMail(options)
 }

 module.exports = sendMail