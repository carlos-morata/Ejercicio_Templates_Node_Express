const router = require('express').Router();
const templateController = require('../controllers/template.controller');

// GET http://localhost:3000/
router.get("/", templateController.getHome);
// GET http://localhost:3000/about

// GET http://localhost:3000/location

// GET http://localhost:3000/mission

// GET http://localhost:3000/contact

module.exports = router;