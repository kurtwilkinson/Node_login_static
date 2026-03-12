const UserController = {}

UserController.getAll = (req, res, next) => {
    console.log(req.user)
    res.status(200).send("ok")
}

export default UserController
