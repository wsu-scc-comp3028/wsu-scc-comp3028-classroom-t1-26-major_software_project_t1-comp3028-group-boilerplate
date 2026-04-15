const users = require("../controllers/authController").users || [];

exports.getProfile = (req, res) => {
    const user = users.find(u => u.id === req.user.id);

    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    res.json({
        id: user.id,
        name: user.name,
        email: user.email
    });
};

exports.updateProfile = (req, res) => {
    const user = users.find(u => u.id === req.user.id);

    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    const { name, email } = req.body;

    if (name) user.name = name;
    if (email) user.email = email;

    res.json({
        message: "Profile updated successfully",
        user: {
            id: user.id,
            name: user.name,
            email: user.email
        }
    });
};