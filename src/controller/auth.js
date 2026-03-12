import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
const users = [
    {
        id: 1,
        email: "kurt@gmail.com",
        password: "test123"
    }
]
const AuthController = {}

AuthController.authenticate = async (req, res) => {
    const { email, password } = req.body
    const user = users.find((user) => user.email === email)

    if (!user) {
        res.status(404).send("User not found")
    }

    const hashedPass = await bcrypt.hash(user.password, 10)
    const isMatch = await bcrypt.compare(password, hashedPass)

    if (user && !isMatch) {
        res.status(404).send("Invalid Credentials")
    }

    const token = jwt.sign({id: user.id, email}, process.env.JWT_SECRET, {expiresIn: "1h"})

    res.status(200).send(token)
}

export default AuthController
