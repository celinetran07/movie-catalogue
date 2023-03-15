
const { isAuthenticated, authenticateUser, logoutUser, getUserDetails, testProtectedRoute } = require('../controller/auth/googleAuth');

const express = require('express');
const router = express.Router();

router.post('/auth', authenticateUser);
router.get('/logout', isAuthenticated, logoutUser);
router.get('/auth/user', isAuthenticated, getUserDetails);
router.get('/protected', isAuthenticated, testProtectedRoute);
router.get('/', (req, res) => res.send("Hello World!"));



module.exports = router;
