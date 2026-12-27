import userModel from "../model/user.model.js";
import { generateHash, generateToken } from "../utils/auth.js";

export const registerController = async (req, res) => {
    const { name, email, password } = req.body;

    const doesUserExists = await userModel.findOne({ email })

    if (doesUserExists) {
        return res.status(400).json({
            error: "user already exists with this email",
            data: {
                field: 'email',
                data: "user already exists with this email"
            }
        })
    }

    const user = await userModel.create({
        name,
        email,
        passwordHash: await generateHash({ password })
    })

    const { accessToken, refreshToken } = generateToken({ userId: user._id });

    user.refreshToken = refreshToken;

    await user.save();

    res.cookie("accessToken", accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 15 * 60 * 1000
    });

    return res.status(201).json({
        user: {
            _id: user._id,
            name: user.name,
            email: user.email
        },
        accessToken
    });
}

