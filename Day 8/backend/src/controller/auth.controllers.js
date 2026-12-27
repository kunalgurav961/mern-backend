
import userModel from "../model/user.model.js";
import { generateHash, generateToken, verifyAccessToken, verifyRefreshToken } from "../utils/auth.js";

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
    res.cookie("refresgToken", refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 7 * 24 * 60 * 60 * 1000
    });

    return res.status(201).json({
        message: "user registered",
        data: {
            user: {
                _id: user._id,
                name: user.name,
                email: user.email
            },
        },
        accessToken
    });
}

export const verifyUser = async (req, res) => {
    const accessToken = req.headers.authorization?.split(' ')[1];

    if (!accessToken) {
        return res.status(401).json({
            msg: "Unauthorised, access!"
        })
    }
    try {
        const decoded = verifyAccessToken(accessToken);
        const user = await userModel.findById(decoded.id);
        return res.status(200).json({
            message: "user fetched!",
            data: {
                user: {
                    name: user.name,
                    email: user.email
                }
            }
        })
    } catch (error) {
        return res.status(401).json({
            msg: "Unauthorized!"
        })
    }


}


export const refreshController = async (req, res) => {
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) { 
        return res.status(401).json({
            msg: "Unauthorized!"
        })
    }

    try {
        const decoded = verifyRefreshToken(refreshToken);

        const user = await userModel.findById(decoded.id);

        if (refreshToken !== user.refreshToken) {
            user.refreshToken = null;
            await user.save()
            return res.status(401).json({
                msg: "Unauthorized! refresh token mismatch!"
            })
        } 

        const { accessToken, refreshToken: newRefreshToken } = generateToken({ userId: user._id })
        
        res.cookies("refreshToken", newRefreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000
        })

        user.refreshToken = newRefreshToken;
        await user.save()

        res.status(200).json({
            msg: "Tokens refreshed!",
            accessToken
        })
        
    } catch (error) {
        return res.status(401).json({
            msg: "Unauthorized!"
        })
    }

}