const { Signup, Login, Logout } = require("../Controllers/AuthController");
const { verifyToken } = require("../Middleware/AuthMiddleware");
const User = require("../Models/UserModel");

const router = require("express").Router();

// Public authentication routes
router.post("/signup", Signup);
router.post("/login", Login);
router.post("/logout", Logout);

// Protected profile route
router.get("/profile", verifyToken, async (req, res) => {
    try {
        const user = await User.findById(req.userId).select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        return res.status(200).json({
            success: true,
            user,
        });

    } catch (error) {
        return res.status(500).json({
            message: "Server error",
        });
    }
});

module.exports = router;