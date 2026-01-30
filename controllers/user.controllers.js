import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { UserModel } from "../model/users.model.js";
import { sendMail } from "../services/mail.service.js";

export const RegisterUserController = async (req, res) => {
    try {
        let { username, password, email, mobile } = req.body;

        if (!username || !password || !email || !mobile) {
            return res.status(401).json({
                success: false,
                message: "all fields are required",
            });
        }

        //hashing password via bcrypt package

        let hashPass = await bcrypt.hash(password, 10);

        let newUser = await UserModel.create({
            username,
            password: hashPass,
            email,
            mobile,
        });

        if (!newUser) {
            return res.status(401).json({
                success: false,
                message: "Something went wrong",
                error: error.message,
            });
        }

        let token = jwt.sign({ id: newUser._id }, process.env.SECRET_KEY, {
            expiresIn: "1h",
        });

        res.cookie("token", token, {
            httpOnly: true,
        });

        return res.status(201).json({
            success: true,
            message: "User Registered successfully",
            user: newUser,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server error",
            error: error.message,
        });
    }
};

export const LoginUserController = async (req, res) => {
    try {
        let { password, email } = req.body;

        if (!password || !email) {
            return res.status(400).json({
                success: false,
                message: "password and email are required",
            });
        }

        let existingUser = await UserModel.findOne({ email });

        if (!existingUser) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        //comparing the password

        let comparePass = await bcrypt.compare(password, existingUser.password);

        if (!comparePass) {
            return res.status(403).json({
                success: false,
                message: " Invalid credentials",
            });
        }

        let token = jwt.sign({ id: existingUser._id }, process.env.SECRET_KEY, {
            expiresIn: "1h",
        });

        res.cookie("token", token, {
            httpOnly: true,
        });

        return res.status(200).json({
            success: true,
            message: "User logged in",
            existingUser,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server error",
            error: error.message,
        });
    }
};

export const LogoutUserContoller = async (req, res) => {
    try {
        let user_id = req.body;

        if (!user_id) {
            return res.status(404).json({
                success: false,
                message: "Id not found",
            });
        }

        res.clearCookie("token");

        return res.status(200).json({
            success: true,
            message: "user Logged out",
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server Error",
            error: error.message,
        });
    }
};

export const ForgotPasswordController = async (req, res) => {
    try {
        let { email } = req.body;

        let existingUser = await UserModel.findOne({ email });

        if (!existingUser) {
            return res.status(401).json({
                success: false,
                message: "Invalid Credentials",
            });
        }

        // REMEMBER - for creating the token, it is neccessary -user_id, SECRET_KEY, and the expiresIn time

        let rawToken = jwt.sign(
            { id: existingUser._id },
            process.env.RAW_TOKEN_SECRET,
            {
                expiresIn: "10m",
            },
        );

        let resetLink = `http://localhost:3000/api/user/reset-password/${rawToken}`;

        let send = await sendMail(
            "suhanisolanki0210@gmail.com",
            "Reset password",
            resetLink,
        );

        return res.status(200).json({
            success: true,
            message: "Email sent successfully to the user! ",
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            messsage: "Internal server Error",
            error: error,
        });
    }
};

export const ResetPasswordController = async (req, res) => {
    try {
        let { token } = req.params;
        console.log(token);

        if (!token) {
            return res.status(404).json({
                success: false,
                message: "token not found",
            });
        }

        let decode = jwt.verify(token, process.env.RAW_TOKEN_SECRET);

        return res.render("reset-password.ejs", { id: decode.id });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "internal server error",
            error: error.message,
        });
    }
};

export const UpdatePasswordController = async (req, res) => {
    try {
        let { password } = req.body;
        let id = req.params.id;
        console.log("id=> ", id);
        console.log("pasword=> ", password);

        if (!password || !id) {
            return res.status(404).json({
                success: false,
                message: "Id or password are required",
            });
        }

        let hashPass = await bcrypt.hash(password, 10);

        const UpdatedUserPassword = await UserModel.findByIdAndUpdate(
            {
                _id: id,
            },
            {
                password: hashPass,
            },
            {
                new: true
            },
        );

        if (!UpdatedUserPassword) {
            return res.status(404).json({
                success: false,
                message: "Your not found",
            });
        }
        return res.status(200).json({
            success: true,
            message: "Password updated",
            user: UpdatedUserPassword,
        });
    } catch (error) {
        console.log("error while updating password", error);
        return res.status(500).json({
            success: false,
            message: "Internal server erroe",
            error: error.message,
        });
    }
};
