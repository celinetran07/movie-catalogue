const { OAuth2Client } = require('google-auth-library');
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);


/**
 * Middleware to check if user is authenticated
 * @param {*} req 
 * @param {*} res 
 * @param {*} next 
 * @author: Harout Dabbaghian
 * @returns 401 if user is not authenticated
 */
const isAuthenticated = (req, res, next) => {
    if (!req.session.user) {
        return res.sendStatus(401); // unauthorized
    }
    next();
};

/**
 * Authenticates user using google auth
 * @param {*} req 
 * @param {*} res 
 * @returns 200 if user is authenticated
 * @returns 401 if user is not authenticated
 * @returns 500 if there is an error
 * @author: Harout Dabbaghian
 */
const authenticateUser = async (req, res) => {
    const { token } = req.body;
    const ticket = await client.verifyIdToken({
        idToken: token,
        audience: process.env.GOOGLE_CLIENT_ID
    });
    if (!ticket) {
        return res.sendStatus(401);
    }
    const { name, email, picture } = ticket.getPayload();
    const user = { "name": name, "email": email, "picture": picture };
    req.session.regenerate(function (err) {
        if (err) {
            return res.sendStatus(500);
        }
        req.session.user = user;
        res.json({ user: user });
    });
};

/**
 * Logs out user by destroying session
 * @param {*} req 
 * @param {*} res 
 * @returns 200 if user is logged out
 * @returns 500 if there is an error
 * @author: Harout Dabbaghian
 */
const logoutUser = (req, res) => {
    req.session.destroy(function (err) {
        if (err) {
            return res.sendStatus(500);
        }
        res.clearCookie('id');
        res.sendStatus(200);
    });
};

const getUserDetails = (req, res) => {
    res.json({ user: req.session.user });
};

//this a test for a protected route: will remove later
const testProtectedRoute = (req, res) => {
    res.status(200).send(`${req.session.user} is authenticated`);
};

module.exports = { isAuthenticated, authenticateUser, logoutUser, getUserDetails, testProtectedRoute };
