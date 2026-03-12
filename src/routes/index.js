import express from "express"
import auth from "../middleware/auth.js"
import AuthController from "../controller/auth.js"
import UserController from "../controller/user.js"

const router = express.Router()

router.post("/login", AuthController.authenticate)

router.get("/user", auth, UserController.getAll)

export default router
