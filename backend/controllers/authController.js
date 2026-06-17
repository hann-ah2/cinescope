const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

function createToken(userId) {
    return jwt.sign(
        {
            userId,
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "7d",
        },
    );
}

function formatUser(user) {
    return {
        id: user._id,
        name: user.name,
        email: user.email,
    };
}

exports.register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (
            typeof name !== "string" ||
            typeof email !== "string" ||
            typeof password !== "string"
        ) {
            return res.status(400).json({
                message: "Name, email and password are required",
            });
        }

        const cleanedName = name.trim();
        const cleanedEmail = email.trim().toLowerCase();

        if (cleanedName.length < 2) {
            return res.status(400).json({
                message: "Name must contain at least 2 characters",
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                message: "Password must contain at least 8 characters",
            });
        }

        const existingUser = await User.findOne({
            email: cleanedEmail,
        });

        if (existingUser) {
            return res.status(409).json({
                message: "An account with this email already exists",
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name: cleanedName,
            email: cleanedEmail,
            password: hashedPassword,
        });

        const token = createToken(user._id.toString());

        res.status(201).json({
            message: "Registration successful",
            token,
            user: formatUser(user),
        });
    } catch (error) {
        console.error("Register error:", error.message);

        if (error.code === 11000) {
            return res.status(409).json({
                message: "An account with this email already exists",
            });
        }

        res.status(500).json({
            message: "Failed to register user",
        });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (typeof email !== "string" || typeof password !== "string") {
            return res.status(400).json({
                message: "Email and password are required",
            });
        }

        const cleanedEmail = email.trim().toLowerCase();

        const user = await User.findOne({
            email: cleanedEmail,
        }).select("+password");

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password",
            });
        }

        const passwordMatches = await bcrypt.compare(
            password,
            user.password,
        );

        if (!passwordMatches) {
            return res.status(401).json({
                message: "Invalid email or password",
            });
        }

        const token = createToken(user._id.toString());

        res.json({
            message: "Login successful",
            token,
            user: formatUser(user),
        });
    } catch (error) {
        console.error("Login error:", error.message);

        res.status(500).json({
            message: "Failed to log in",
        });
    }
};

exports.getCurrentUser = async (req, res) => {
    try {
        const user = await User.findById(req.userId);

        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        res.json({
            user: formatUser(user),
        });
    } catch (error) {
        console.error("Get current user error:", error.message);

        res.status(500).json({
            message: "Failed to fetch user",
        });
    }
};