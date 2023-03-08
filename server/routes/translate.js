const getTranslation = require('../controller/translateText');
const express = require('express');
const router = express.Router();

router.get('/translate/:text', getTranslation.translateLangauge);
router.get('/', (req, res) => res.send("Hello World!"));

module.exports = router;