// const express = require('express');
// const router = express.Router();
// const authController = require('../controllers/auth.controller');
// const validate = require('../validators/validate');
// const { registerSchema, loginSchema } = require('../validators/auth.validator');

// router.post('/register', validate(registerSchema), authController.register);
// router.post('/login', validate(loginSchema), authController.login);


// // Alternative without validation middleware
// router.post('/register', authController.register);
// router.post('/login', authController.login);

// module.exports = router;


const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const validate =  require('../validators/validate');
const {registerSchema , loginSchema} = require('../validators/auth.validator')


router.post('/register', validate(registerSchema));
router.post('/login', validate(loginSchema));

module.exports = router;