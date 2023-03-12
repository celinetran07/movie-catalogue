const { OAuth2Client } = require('google-auth-library');
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const isAuthenticated = (req, res, next) => {
    if (!req.session.user) {
        return res.sendStatus(401); // unauthorized
    }
    next();
};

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
