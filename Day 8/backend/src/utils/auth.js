import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

import config from '../config/config.js'

export const generateToken = ({ userId }) => {
    const accessToken = jwt.sign({ id: userId }, config.ACCESS_TOKEN_SECRET, { expiresIn: '15m' })
    const refreshToken = jwt.sign({ id: userId }, config.REFRESH_TOKEN_SECRET, { expiresIn: '7d' })
    return { accessToken, refreshToken }
}

export const generateHash = async ({ password }) => {
    return bcrypt.hash(password, 10)
}

export const verifyAccessToken = (token) => {
    try {
        const decoded = jwt.verify(token, config.ACCESS_TOKEN_SECRET)
        return decoded
    } catch (error) {
        console.log(error.message )
    }
}

export const verifyRefreshToken = (token) => {
    try {
        const decoded = jwt.verify(token, config.REFRESH_TOKEN_SECRET)
        return decoded
    } catch (error) {
        console.log(error.message)
    }
}