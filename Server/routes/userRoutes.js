const {Router} = require("express");
const {registerUser, loginUser, getAuthors, getUser, changeUserAvatar, editUser} = require("../controllers/userControllers");

const authMiddleware = require("../middleware/authmiddleware");

const router = Router();

router.post("/register",registerUser);
router.post("/login",loginUser);
router.get("/:id",getUser);
router.get("/",getAuthors);
router.post("/change-avatar",authMiddleware, changeUserAvatar);
router.patch("/edit-user",authMiddleware, editUser);

module.exports = router;