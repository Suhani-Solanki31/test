import express from "express";
import dotenv from "dotenv"
import cookieParser from "cookie-parser";
import { connectDB } from "./config/db.js";
import { routes as AuthRouter } from "./routes/user.routes.js";
dotenv.config();

const app = express();

connectDB();

app.set("view engine","ejs");


//middlewares
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({extended:true}));

//routes
app.use("/api/user",AuthRouter)


//forgot password  code(API)
app.get("/",(req,res)=>{
  return  res.render("index.ejs");
})

app.get("/email-page",(req,res)=>{
    return res.render("email.ejs")
})



app.listen(3000,()=>{
    console.log("running 3000");
})
