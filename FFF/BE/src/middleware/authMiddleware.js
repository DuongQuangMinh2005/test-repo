const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
dotenv.config();

const authMiddleware = (req, res, next) => {
    const token = req.headers.token?.split(" ")[1];
    jwt.verify(token, process.env.ACCESS_TOKEN, function (err, user) {
        if (err) {
            return res.status(401).json({
                status: 'ERR',
                message: 'The authemtication'
            })
        }
        if (user.isAdmin) {
            next()
        } else {
            return res.status(401).json({
                status: 'ERR',
                message: 'The authemtication'
            })
        }
    });
}

const authUserMiddleware = (req, res, next) => {
    const token = req.headers.token.split(" ")[1];
    const userId = req.params.id;
    jwt.verify(token, process.env.ACCESS_TOKEN, function (err, user) {
        if (err) {
            return res.status(401).json({
                status: 'ERR',
                message: 'The authemtication'
            })
        }
        console.log('user', user)
        if (user?.isAdmin || user?.id === userId) {
            next()
        } else {
            return res.status(401).json({
                status: 'ERR',
                message: 'The authemtication'
            })
        }
    });
}


module.exports = {
    authMiddleware,
    authUserMiddleware
}