import jwt from "jsonwebtoken";
import userModel from "../models/user.model.js";

export const registerController = async (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({
            message: "name, emaill and password required!"
        })
    }
    
    // creating a jwt token for the user
    const accessToken = jwt.sign(
        {
            name, email
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "15m"
        }
    )
    res.cookie("accessToken", accessToken, { httpOnly: true });
    const refreshToken = jwt.sign(
        {
            name, email
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "7d"
        }
    )

    // register user
    const user = await userModel.create({ name, email, password, refreshToken });

    return res.status(201).json({
        msg: 'user registered!',
        user: {
            name, refreshToken
        }
    })

    
}

export const loginController = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password)
        return res.status(400).json({ message: "email and password are required" });

    // password is select:false in the schema, so ask for it explicitly
    const user = await userModel.findOne({ email }).select("+password");

    if (!user)
        return res.status(401).json({ message: "invalid email or password" });

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch)
        return res.status(401).json({ message: "invalid email or password" });

    const accessToken = signToken(user);
    res.cookie("token", accessToken, { httpOnly: true });

    return res.status(200).json({ message: "logged in" });
};

