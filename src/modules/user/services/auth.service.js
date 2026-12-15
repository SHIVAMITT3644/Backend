
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const userRepository = require('../repositories/user.repository');

// Generate JWT access token
const createAccessToken = (user) => {
    if (!process.env.JWT_SECRET) {
        throw new Error('JWT_SECRET is not configured');
    }

    return jwt.sign(
        {
            userId: user._id,
            role: user.role,
            societyId: user.societyId
        },
        process.env.JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRES_IN || '1d'
        }
    );
};

// Remove password before sending user data to client
const getSafeUser = (user) => {
    const userObject = user.toObject();

    delete userObject.password;

    return userObject;
};

// Register new user
const registerUser = async (userData) => {
    const existingEmail = await userRepository.findByEmail(
        userData.email,
        userData.societyId
    );

    if (existingEmail) {
        const error = new Error('Email already registered in this society');
        error.statusCode = 409;
        throw error;
    }

    const existingMobile = await userRepository.findByMobileNumber(
        userData.mobileNumber,
        userData.societyId
    );

    if (existingMobile) {
        const error = new Error('Mobile number already registered in this society');
        error.statusCode = 409;
        throw error;
    }

    // Hash password before saving
    const hashedPassword = await bcrypt.hash(userData.password, 12);

    const user = await userRepository.create({
        ...userData,
        password: hashedPassword
    });

    return {
        user: getSafeUser(user),
        accessToken: createAccessToken(user)
    };
};

// Login existing user
const loginUser = async ({ email, password, societyId }) => {
    const user = await userRepository.findByEmail(email, societyId);

    if (!user) {
        const error = new Error('Invalid email or password');
        error.statusCode = 401;
        throw error;
    }

    if (!user.isActive) {
        const error = new Error('Your account is inactive');
        error.statusCode = 403;
        throw error;
    }

    // Compare entered password with stored hash
    const isPasswordValid = await bcrypt.compare(
        password,
        user.password
    );

    if (!isPasswordValid) {
        const error = new Error('Invalid email or password');
        error.statusCode = 401;
        throw error;
    }

    return {
        user: getSafeUser(user),
        accessToken: createAccessToken(user)
    };
};

module.exports = {
    registerUser,
    loginUser
};
