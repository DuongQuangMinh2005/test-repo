const User = require("../models/UserModel");
const bcypt = require('bcryptjs');
const { generateAccessToken, generateRefreshToken } = require("./JwtService");
const { JsonWebTokenError } = require("jsonwebtoken");

const createUser = (newUser) => {
    return new Promise(async (resolve, reject) => {
        const { name, email, password, confirmPassword, phone } = newUser;
        try {
            const checkUser = await User.findOne({
                email: email
            })
            if (checkUser != null) {
                resolve({
                    status: 'ERR',
                    message: 'The email already exists'
                })
            }
            const hash = bcypt.hashSync(password, 10);
            const createdUser = await User.create({
                name,
                email,
                password: hash,
                phone
            })
            if (createdUser) {
                resolve({
                    status: 'OK',
                    message: 'successfully',
                    data: createdUser
                })
            }
            resolve({})
        } catch (e) {
            reject(e);
        }
    });

}

const loginUser = (userLogin) => {
    return new Promise(async (resolve, reject) => {
        const { email, password } = userLogin;
        try {
            const checkUser = await User.findOne({
                email: email
            })
            if (checkUser === null) {
                resolve({
                    status: 'ERR',
                    message: 'The user is not defined'
                })
            }
            const comparePassword = bcypt.compareSync(password, checkUser.password);

            if (!comparePassword) {
                resolve({
                    status: 'ERR',
                    message: 'The password or user is not incorrect'
                })
            }

            const access_token = await generateAccessToken({
                id: checkUser.id,
                isAdmin: checkUser.isAdmin
            })

            const refresh_token = await generateRefreshToken({
                id: checkUser.id,
                isAdmin: checkUser.isAdmin
            })

            resolve({
                status: 'OK',
                message: 'successfully',
                access_token,
                refresh_token
            })
        } catch (e) {
            reject(e);
        }
    });

}

const updateUser = (id, data) => {
    return new Promise(async (resolve, reject) => {
        try {
            const checkUser = await User.findOne({
                _id: id
            })
            if (checkUser === null) {
                resolve({
                    status: 'ERR',
                    message: 'The user is not defined'
                })
            }

            const updateUser = await User.findByIdAndUpdate(id, data, { new: true });
            resolve({
                status: 'OK',
                message: 'successfully',
                data: updateUser
            })
        } catch (e) {
            reject(e);
        }
    });

}

const deleteUser = (id) => {
    return new Promise(async (resolve, reject) => {
        try {
            const checkUser = await User.findOne({
                _id: id
            })
            if (checkUser === null) {
                resolve({
                    status: 'ERR',
                    message: 'The user is not defined'
                })
            }

            await User.findByIdAndDelete(id);
            resolve({
                status: 'OK',
                message: 'delete user successfully',
            })
        } catch (e) {
            reject(e);
        }
    });

}

const getAllUsers = () => {
    return new Promise(async (resolve, reject) => {
        try {
            const allUser = await User.find();
            resolve({
                status: 'OK',
                message: 'get all users successfully',
                data: allUser
            })
        } catch (e) {
            reject(e);
        }
    });

}

const getDetailsUsers = (id) => {
    return new Promise(async (resolve, reject) => {
        try {
            const user = await User.findOne({
                _id: id
            })
            if (user === null) {
                resolve({
                    status: 'ERR',
                    message: 'The user is not defined'
                })
            }

            resolve({
                status: 'OK',
                message: 'successfully',
                data: user
            })
        } catch (e) {
            reject(e);
        }
    });

}




module.exports = {
    createUser,
    loginUser,
    updateUser,
    deleteUser,
    getAllUsers,
    getDetailsUsers,

}
