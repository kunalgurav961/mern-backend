import signToken from '../../utils/token.js';
import userModel from '../models/users.model.js'
import bcrypt from 'bcryptjs'

export const loginController = (req, res) => {
    const { email, password } = req.body;
    res.send(`email: ${email}, password: ${password}`)
}


export const registerController = async (req, res) => {
    const { name, email, password } = req.body;

    // 1. validate
    if (!name || !email || !password)
        return res.status(400).json({ message: "all fields are required" });

    // 2. is this email already admitted?
    const exists = await userModel.findOne({ email });
    if (exists)
        return res.status(409).json({ message: "email already registered" });

    // 3. hash — the plain password must never reach the database
    const hashedPassword = await bcrypt.hash(password, 10);

    // 4. create the user (the register entry)
    const user = await userModel.create({ name, email, password: hashedPassword });

    // 5. issue the ID card
    const token = signToken(user);
    res.cookie("token", token, { httpOnly: true });

    return res.status(201).json({
        message: "registered successfully",
        user: { id: user._id, name: user.name, email: user.email }
    });                                // ↑ never send the password back
};