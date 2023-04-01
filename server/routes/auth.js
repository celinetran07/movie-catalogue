/**
 * @file auth.js
 * @fileoverview This file contains all the routes for the auth module.
 * @author Harout Dabbaghian
 */

const { isAuthenticated, authenticateUser, logoutUser, getUserDetails, testProtectedRoute } = require('../controller/auth/googleAuth');
const express = require('express');
const router = express.Router();

router.post('/auth', authenticateUser);
router.get('/logout', isAuthenticated, logoutUser);
router.get('/auth/user', isAuthenticated, getUserDetails);
router.get('/protected', isAuthenticated, testProtectedRoute);
router.get('/', (req, res) => res.send("Hello World!"));



module.exports = router;
