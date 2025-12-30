// Register a user
// POST api/users/register
const HttpError = require("../models/errorModel");

const User = require("../models/userModel");

const bcrypt = require("bcryptjs");

const jwt = require("jsonwebtoken");

const fs = require("fs");

const path = require("path");

const {v4: uuid} = require("uuid");

const registerUser = async (req,res,next) => {
    try {
        const {name, email, password, password2} = req.body;

        if(!name || !email || !password ) 
        {
            return next (new HttpError("Fill in all fields", 422));
        }
        const newEmail = email.toLowerCase();

        const emailExist = await User.findOne ({ email: newEmail});
        if (emailExist)
        {
            return next(new HttpError("Email already exists", 422));
        }

        // trimming password
        if (password.trim().length < 6)
        {
            return next(new HttpError("Password should be atleast 6 characters long", 422))
        }

        if (password != password2)
        {
            return next(new HttpError("Password do not match", 422));
        }

        const salt = await bcrypt.genSalt(10);

        const hashedPass = await bcrypt.hash(password, salt)

        const newUser = await User.create({
            name, email: newEmail, password: hashedPass
        })

        res.status(201).json(`New User ${newUser.email} just registered successfully!!`)

    } catch (error) {
        return next(new HttpError("User Registration Failed", 422));
    }
}

// Login User
const loginUser = async (req,res,next) => {
    try{
        const { email, password} = req.body;
        if (!email || !password) {
            return next(new HttpError("Fill in all fields", 422))
        }
        const newEmail = email.toLowerCase();

        const user = await User.findOne({ email: newEmail});
        if (!user)
        {
            return next(new HttpError("Invalid credentials", 422));
        }
        const comparePass = await bcrypt.compare(password, user.password)
        if(!comparePass)
        {
            return next(new HttpError("Invalid credentials", 422));
        }
        const {_id : id, name} = user;
        // creating a token using jsonwebtoken
        const token = jwt.sign({ id, name}, process.env.JWT_SECRET, {
            expiresIn: "1d"
        });
        res.status(200).json({ token, id, name});
    } catch(error){
        return next(
            new HttpError("Login failed . Please check your credentials", 422)
        )
    }
}

// User Profile  ====PROTECTED====
const getUser = async (req,res,next) => {
    try{
        const {id} = req.params;
        const user = await User.findById(id).select("-password");
        if (!user)
        {
            return next(new HttpError("User not found", 404));
        }
        res.status(200).json(user);
    } catch(error){
        return next(new HttpError(error))
    }
}

const changeUserAvatar = async (req,res,next) => {
    try{
       if (!req.files.avatar)
       {
           return next(new HttpError("Please choose an image", 422));
       }
       const user = await User.findById(req.user.id);

       //delete old avatar
       if (user.avatar){
           fs.unlink(path.join(__dirname, "..", "uploads", user.avatar), (err) => {
               if (err){
                   return next(new HttpError(err))
               }
           })
       }

       const {avatar} = req.files;
       // check file's size
       if (avatar.size > 500000)
       {
           return next(new HttpError("Profile picture too large, should be less than 500kb", 422));
       }

        // changing filename
        let filename;
        filename = avatar.name;
        let splittedName = filename.split(".");
        let newFilename = splittedName[0] + uuid() + "." + splittedName[splittedName.length - 1];

        // upload files
        avatar.mv(path.join(__dirname, "..", "uploads", newFilename),
        async (err) => {
            if(err){
                return next(new HttpError(err));
            }
            const updatedAvatar = await User.findByIdAndUpdate(req.user.id, {avatar:
            newFilename}, {new: true});
            if (!updatedAvatar)
            {
                return next(new HttpError("Avatar couldn't be changed", 422));
            }
            res.status(200).json(updatedAvatar);
        }
        )

    } catch(error){
        return next(new HttpError(error))
    }
}
const editUser = async (req,res,next) => {
    try{
        const { name, email, currentPassword, newPassword, confirmNewPassword}
        = req.body;
        if (!name, !email, !currentPassword, !newPassword)
        {
            return next(new HttpError("fill in all fields", 422));
        }
        // get user data
        const user = await User.findById(req.user.id);
        if(!user)
        {
            return next(new HttpError("User not found", 403));
        }
        // make sure email dosen't exist...
        const emailExist = await User.findOne({email});
        // we want to update other details with/without changing the email
        if (emailExist && emailExist.id != req.user.id)
        {
            return next(new HttpError("Email already exist", 422));
        }
        // password confirmation
        const validatedPassword = await bcrypt.compare(currentPassword, user.password);
        if (!validatdPassword) {
            return next(new HttpError("Invalid Password", 422))
        }
        if (newPassword !== confirmNewPassword)
        {
            return next(new HttpError("New Password do not match", 422))
        };
        const salt = await bcrypt.genSalt(10);
        const hash = await bcrypt.hash(newPassword, salt);

        const newInfo = await User.findByIdAndUpdate(req.user.id, { name, email, password : hash},
            {new : true});
            res.status(200).json(newInfo)



    }catch(error){
        return next(new HttpError(error))
    }
}

const getAuthors = (req,res,next) => {
    res.json("Get all Authors");
}

module.exports = {
    registerUser, loginUser, getUser, changeUserAvatar, editUser, getAuthors
}