import mongoose from "mongoose";

export const connectDB = async()=>{
    try {
        const res = mongoose.connect(`${process.env.MONGO_URL}H&M_DB`);
        if(res){
            console.log("connected DB ");
        }
    } catch (error) {
        console.log("error in connection");
    }
}