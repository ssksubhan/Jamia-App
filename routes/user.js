
const express =require('express');
const router = express.Router();
const cloudinary = require('cloudinary').v2;
require('dotenv').config();
const User = require('../model/User');
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const jwt= require('jsonwebtoken')


cloudinary.config({
    cloud_name:process.env.CLOUD_NAME,
    api_key:process.env.API_KEY,
    api_secret:process.env.API_SECRET
})

//signup
router.post('/signup',(req,res)=>{
User.find({email:req.body.email})
.then(users=>{
    if (users.length >0){
        return res.status(500).json({
            error:'email already regisered'
        })
    }
 cloudinary.uploader.upload(req.files.image.tempFilePath,(err,result)=>{
  
bcrypt.hash(req.body.password,10,(err,hash)=>{

  if(err){

    return res.status(500).json({
      error:err
      
    })
  }
  const newUser = new User({
    _id: new mongoose.Types.ObjectId,
    fullName:req.body.fullName,
     email:req.body.email,
    phone:req.body.phone,
    password:hash,
    imageUrl:result.secure_url,
    imageId:result.public_id
  })
  newUser.save().then(result=>{
   res.status(200).json({
    newUser:result
   })
  })
  .catch(err=>{
    console.log(err);
    res.status(500).json({
      error:err
    })
    
  })
})
  
   })
})
  
})

//logn
router.post('/login',(req,res)=>{
    User.find({email:req.body.email})
    .then(users=>{
        if(users.length == 0){
            return res.status(500).json({
                message:'email not found'
            })
        }
        bcrypt.compare(req.body.password,users[0].password,(err,result)=>{
            if(!result){
                return res.status(500).json({
                    error:'password Matching Fail..'
                })
            }
            const token = jwt.sign({
                email:users[0].email,
                fullName:users[0].fullName,
                phone:users[0].phone,
                uId:users[0]._id
            },
          'sbs online class 123',
          {
            expiresIn:'365d'
          }
          );
          res.status(200).json({
            _id:users[0].id._id,
            token:token,
            fullName:users[0].fullName,
            phone:users[0].phone,
            email:users[0].email,
            imageUrl:users[0].imageUrl,
            imageId:users[0].imageId

          })

        })
    })
})

 module.exports = router;