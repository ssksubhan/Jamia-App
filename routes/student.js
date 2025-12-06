const express = require('express')
const router = express.Router()
const checkAuth = require('../middleware/checkAuth');
const Student = require('../model/Student');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
// const { $where } = require('../model/Course');
const cloudinary = require('cloudinary').v2;
const Fee = require('../model/Fee')
const course = require('../model/Course');
const Course = require('../model/Course');



cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.API_KEY,
    api_secret: process.env.API_SECRET
})


//addnew Student
router.post('/add-student', checkAuth, (req, res) => {
    const token = req.headers.authorization.split(" ")[1]
    const verify = jwt.verify(token, 'sbs online class 123');
    console.log(req.body);
    console.log(req.files.image);



    cloudinary.uploader.upload(req.files.image.tempFilePath, (err, result) => {
        console.log(err);
        const newStudent = new Student({
            _id: new mongoose.Types.ObjectId,
            fullName: req.body.fullName,
            fatherName: req.body.fatherName,
            phone: req.body.phone,
            email: req.body.email,
            permanentAddress: req.body.permanentAddress,
            admissionDate: req.body.admissionDate,
            naturofEntery: req.body.naturofEntery,
            address: req.body.address,
            overallCondition: req.body.overallCondition,
            courseId: req.body.courseId,
            uId: verify.uId,
            imageUrl: result.secure_url,
            imageId: result.public_id

        })
        newStudent.save()
            .then(result => {
                res.status(200).json({
                    newStudent: result
                })
            })
            .catch(err => {
                console.log(err)
                res.status(500).json({
                    error: err
                })
            })
    })
})

//get all own student 
router.get('/all-students', checkAuth, (req, res) => {
    const token = req.headers.authorization.split(" ")[1]
    const verify = jwt.verify(token, 'sbs online class 123');

    Student.find({ uId: verify.uId })
        .select('_id uId fullName phone address email  courseId imageUrl imageId')
        .then(result => {
            res.status(200).json({
                student: result
            })
        })
        .catch(err => {
            res.status(500).json({
                error: err
            })
        })
})
// get  student detail by id ----(newAdded)
router.get('/student-detail/:id', checkAuth, (req, res) => {
    const token = req.headers.authorization.split(" ")[1]
    const verify = jwt.verify(token, 'sbs online class 123');

    Student.findById(req.params.id)
        .select('_id uId fullName fatherName month year majmoiKafiyat phone address permanentAddress  admissionDate naturofEntery email  courseId imageUrl imageId')
        .then(result => {
            Fee.find({ uId: verify.uId, courseId: result.courseId, phone: result.phone })
                .then(feeData => {
                    Course.findById(result.courseId)
                        .then(courseDetail => {
                            res.status(200).json({
                                studentDetail: result,
                                feeDetail: feeData,
                                courseDetail: courseDetail
                            })
                        })
                        .catch(err => {
                            console.log(err);
                            res.status(500).json({
                                error: err
                            })
                        })

                })
                .catch(err => {
                    console.log(err);
                    res.status(500).json({
                        error: err
                    })
                })

        })
        .catch(err => {
            res.status(500).json({
                error: err
            })
        })
})


//get own all students for a cusers
router.get('/all-students/:courseId', checkAuth, (req, res) => {
    const token = req.headers.authorization.split(" ")[1]
    const verify = jwt.verify(token, 'sbs online class 123');

    Student.find({ uId: verify.uId, courseId: req.params.courseId })
        .select('_id uId fullName phone address email  courseId imageUrl imageId')
        .then(result => {
            res.status(200).json({
                student: result
            })
        })
        .catch(err => {
            res.status(500).json({
                error: err
            })
        })
})

//delete student
router.delete('/:id', checkAuth, (req, res) => {
    const token = req.headers.authorization.split(" ")[1]
    const verify = jwt.verify(token, 'sbs online class 123');

    Student.findById(req.params.id)
        .then(student => {
            console.log(student);
            if (student.uId === verify.uId) {
                Student.findByIdAndDelete(req.params.id)
                    .then(result => {
                        console.log(student)
                        cloudinary.uploader.destroy(student.imageId, (deletedImage) => {
                            res.status(200).json({
                                message: result
                            })
                        })
                    })
                    .catch(err => {
                        res.status(500).json({
                            msg: err
                        })
                    })
            }
            else {
                return res.status(401).json({
                    message: "bad request"
                })
            }
        })
})

//update Course
router.put('/:id', checkAuth, (req, res) => {
    const token = req.headers.authorization.split(" ")[1]
    const verify = jwt.verify(token, 'sbs online class 123');
    console.log(verify.uId);

    Student.findById(req.params.id)
        .then(student => {
            if (verify.uId !== student.uId) {
                return res.status(500).json({
                    error: "your not eligible to update data"
                })
            }
            if (req.files) {
                cloudinary.uploader.destroy(student.imageId, (deleteImage) => {
                    cloudinary.uploader.upload(req.files.image.tempFilePath, (err, result) => {
                        const newUpdatedStudent = {
                            fullName: req.body.fullName,
                            fatherName: req.body.fatherName,
                            phone: req.body.phone,
                            email: req.body.email,
                            address: req.body.address,
                            permanentAddress: req.body.permanentAddress,
                            naturofEntery: req.body.naturofEntery,
                            admissionDate: req.body.admissionDate,
                            courseId: req.body.courseId,
                            uId: verify.uId,
                            imageUrl: result.secure_url,
                            imageId: result.public_id

                        }

                        Student.findByIdAndUpdate(req.params.id, newUpdatedStudent, { new: true })
                            .then(data => {
                                res.status(200).json({
                                    updatedStudent: data
                                })
                            })
                            .catch(err => {
                                console.log(err);
                                res.status(500).json({
                                    error: err
                                })
                            })

                    })

                })
            }
            else {
                const updatedData = {
                    fullName: req.body.fullName,
                    fatherName: req.body.fatherName,
                    phone: req.body.phone,
                    email: req.body.email,
                    address: req.body.address,
                    permanentAddress: req.body.permanentAddress,
                    admissionDate: req.body.admissionDate,
                    naturofEntery: req.body.naturofEntery,
                    overallCondition: req.body.overallCondition,
                    month: req.body.month,year: req.body.year,
                    majmoiKafiyat: req.body.majmoiKafiyat,
                    courseId: req.body.courseId,
                    uId: verify.uId,
                    imageUrl: student.imageUrl,
                    imageId: student.imageId

                }
                Student.findByIdAndUpdate(req.params.id, updatedData, { new: true })
                    .then(data => {
                        res.status(200).json({
                            updatedCourse: data
                        })
                    })
                    .catch(err => {
                        console.log(err);
                        res.status(500).json({
                            error: err
                        })
                    })
            }
        })
        .catch(err => {
            res.status(500).json({
                error: err
            })
        })
})
//get lateset student data
router.get('/latest-student', checkAuth, (req, res) => {
    const token = req.headers.authorization.split(" ")[1]
    const verify = jwt.verify(token, 'sbs online class 123');

    Student.find({ uId: verify.uId })
        .sort({ $natural: -1 })
        .limit(5).then(result => {
            res.status(200).json({
                students: result
            })
        })
        .catch(err => {
            res.status(500).json({
                error: err
            })
        })
})


module.exports = router;