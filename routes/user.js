const express = require('express');
const {handleCreateUser, handleGetAllUsers, 
    handleGetUserById, handleDeleteUserById} = require('../controllers/user');

const router = express.Router();

router.route('/')
    .get(handleGetAllUsers)
    .post(handleCreateUser);
    
router.route('/:id')
    .get(handleGetUserById)
    .delete(handleDeleteUserById);

module.exports = router;

