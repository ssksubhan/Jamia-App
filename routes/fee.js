const express = require('express');
const checkAuth = require('../middleware/checkAuth');
const router = express.Router()
const jwt = require('jsonwebtoken');
const Fee = require('../model/Fee');
const mongoose = require('mongoose');


//signup
router.post('/add-fee', checkAuth, (req, res) => {
    const token = req.headers.authorization.split(" ")[1]
    const verify = require('jsonwebtoken').verify(token, 'sbs online class 123');


    const newFee = new Fee({
        _id: new mongoose.Types.ObjectId,
       fullName: req.body.fullName,
        phone: req.body.phone,
        courseId: req.body.courseId,
        uId: verify.uId,
        attendance: req.body.attendance || ['', '', '', '', ''],
        totalAttendance: req.body.totalAttendance || ['', '', '', '', ''],
        ashbakManzil: req.body.ashbakManzil || ['', '', '', '', ''],
        akhlaqShikayat: req.body.akhlaqShikayat || ['', '', '', '', ''],
    })
    newFee.save()
        .then(result => {
            res.status(200).json({
                newFee: result
            })
        })
        .catch(err => {
            console.log(err)
            res.status(500).json({
                error: err
            })
        })            
})
// get all fee collection for a user
router.get('/payment-history', checkAuth, (req, res) => {
    const token = req.headers.authorization.split(" ")[1]
    const verify = jwt.verify(token, 'sbs online class 123');
    Fee.find({ uId: verify.uId })
    .then(result => {
        res.status(200).json({
            paymentHistory: result
        })
    })

    .catch(err => {
        console.log(err);
        res.status(500).json({
            error: err
        })
    })
})

//get all pyments for any student in any course
router.get('/all-payment',checkAuth,(req,res)=>{
    const token = req.headers.authorization.split(" ")[1]
    const verify = jwt.verify(token, 'sbs online class 123');
 
    Fee.find({uId:verify.uId,courseId:req.query.courseId,phone:req.query.phone})
    .then(result=>{
        res.status(200).json({
            fees:result
        })
        })
        .catch(err=>{
         res.status(500).json({
            error:err
         }) 
    })
})






module.exports = router;



















// const express = require('express');
// const checkAuth = require('../middleware/checkAuth');
// const router = express.Router()
// const jwt = require('jsonwebtoken');
// const Fee = require('../model/Fee');
// const mongoose = require('mongoose');


// //signup
// router.post('/add-fee', checkAuth, (req, res) => {
//     const token = req.headers.authorization.split(" ")[1]
//     const verify = require('jsonwebtoken').verify(token, 'sbs online class 123');


//     const newFee = new Fee({
//         _id: new mongoose.Types.ObjectId,
//         fullName: req.body.fullName,
//         phone: req.body.phone,
//         courseId: req.body.courseId,
//         uId: verify.uId,
//         amount: req.body.amount,
//         remarks: req.body.remarks      
//     })
//     newFee.save()
//         .then(result => {
//             res.status(200).json({
//                 newFee: result
//             })
//         })
//         .catch(err => {
//             console.log(err)
//             res.status(500).json({
//                 error: err
//             })
//         })            
// })
// // get all fee collection for a user
// router.get('/payment-history', checkAuth, (req, res) => {
//     const token = req.headers.authorization.split(" ")[1]
//     const verify = jwt.verify(token, 'sbs online class 123');
//     Fee.find({ uId: verify.uId })
//     .then(result => {
//         res.status(200).json({
//             paymentHistory: result
//         })
//     })
//     .catch(err => {
//         console.log(err);
//         res.status(500).json({
//             error: err
//         })
//     })
// })

// //get all pyments for any student in any course
// router.get('/all-payment',checkAuth,(req,res)=>{
//     const token = req.headers.authorization.split(" ")[1]
//     const verify = jwt.verify(token, 'sbs online class 123');
 
//     Fee.find({uId:verify.uId,courseId:req.query.courseId,phone:req.query.phone})
//     .then(result=>{
//         res.status(500).json({
//             fees:result
//         })
//         })
//         .catch(err=>{
//          res.status(50).json({
//             error:err
//          }) 
//     })
// })








module.exports = router;