const User = require('../model/user')
async function handleCreateUser(req, res){
    try{
        const body = req.body;
        if(!body.firstName || !body.email || !body.jobTitle || !body.gender){
            return res.status(400).json({
                msg : "Bad request. Include all mandatory fields"
            });
        }
        const newUser = await User.create(body);
        return res.status(201).json({
            msg : "User Created",
            data : newUser
        })
    } catch(err){
        console.log(err);
        return res.status(500).json({
            error : "Internal server error"
        });
    }
}

async function handleGetAllUsers(req, res){
    try{
        const allUsers = await User.find();
        return res.status(200).json(allUsers);
    } catch(err){
        console.log(err);
        return res.status(500).json({
            error : "Internal server error. Unable to fetch users."
        });
    }
}

async function handleGetUserById(req, res){
    try{
        const id = req.params.id;
        const user = await User.findById(id);
        if(!user){
            return res.status(404).json({
                error : "404 Not Found"
            });
        }
        return res.status(200).json(user);

    } catch(err){
        console.log(err);
        return res.status(500).json({
            msg : "Failed to fetch user data"
        })
    }
}

async function handleDeleteUserById(req, res){
    try{
        const id = req.params.id;
        const user = await User.findByIdAndDelete(id);
        if(!user){
            return res.status(404).json({
                msg : "404 Not Found"
            });
        }
        return res.status(204).send();
    } catch(err){
        console.log(err);
        return res.status(500).json({
            error : "Internal server error"
        });
    }
}
module.exports = {
    handleCreateUser,
    handleGetAllUsers,
    handleGetUserById,
    handleDeleteUserById
}