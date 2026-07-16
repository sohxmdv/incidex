const User = require("../models/User");
const generateToken = require("../utils/generateToken");

/**
 * @route   POST /api/auth/register
 * @desc    Register a new user
 * @access  Public
 */
const registerUser = async (req, res) => {
    try {
        const { firstName, lastName, email, password } = req.body;
        // Note: role is intentionally NOT taken from req.body.
        // Public registration always defaults to the schema's "engineer" role.
        // Role elevation must go through a separate admin-only endpoint later.

        // Basic presence check - deeper validation belongs in validations/ layer
        if (!firstName || !lastName || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields",
            });
        }

        // Prevent duplicate accounts
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "User already exists with this email",
            });
        }

        // Password gets hashed automatically via the pre("save") hook on User
        const user = await User.create({
            firstName,
            lastName,
            email,
            password,
            // role omitted - schema default ("engineer") applies
        });

        const token = generateToken(user._id, user.role);

        res.status(201).json({
            success: true,
            message: "User registered successfully",
            token,
            user: {
                id: user._id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                role: user.role,
            },
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Something went wrong during registration",
            error: error.message,
        });
    }
};

/**
 * @route   POST /api/auth/login
 * @desc    Authenticate user and return a token
 * @access  Public
 */
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please provide email and password",
            });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
            });
        }

        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
            });
        }

        // Track last login timestamp
        user.lastLogin = new Date();
        await user.save();

        const token = generateToken(user._id, user.role);

        res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            user: {
                id: user._id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                role: user.role,
            },
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Something went wrong during login",
            error: error.message,
        });
    }
};

module.exports = { registerUser, loginUser };