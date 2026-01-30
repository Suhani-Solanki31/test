import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const transporter = nodemailer.createTransport({
    service:"gmail",
    auth:{
        user:process.env.MAIL_USER,
        pass:process.env.MAIL_PASSWORD,
    }
})

export const sendMail = async (to,subject, html)=>{
    let info = {
        to,
        subject,
        html,
    }

    return await transporter.sendMail(info);
};


