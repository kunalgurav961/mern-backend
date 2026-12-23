import jwt from 'jsonwebtoken'

function signToken(user) {
    return jwt.sign(
        { id: user._id, role: user.role },   // payload — small on purpose
        process.env.JWT_SECRET,                // secret — never hardcode it
        { expiresIn: "7d" }                    // adds iat + exp for you
    );
}

export default signToken