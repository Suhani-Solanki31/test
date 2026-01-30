import mongoose from "mongoose";

let userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
      },
      email: {
        type: String,
        required: true,
        unique:true,
      },
      mobile: {
        type: String,
        required: true,
        minlength: 10,
        maxlemgth: 10,
        unique:true
      },
      password: {
        type: String,
        required: true,
        minlength: 6,
      },
},{
    timestamps:true,
})


export const UserModel = mongoose.model("Users",userSchema);