const mongoose = require('mongoose');
const Course = require('./Course');

const studentSchema = new mongoose.Schema({
    _id: mongoose.Types.ObjectId,
    fullName: { type: String, required: true },
    fatherName: { type: String, trim: true },          // new
    phone: { type: String, required: true },
    email: { type: String, required: true },
    permanentAddress: { type: String, trim: true },// new
    admissionDate: { type: Date },
    naturofEntery: { type: String, required: true },                   // new
    address: { type: String, required: true },
    overallCondition: { type: String, default: "Good" },
    month: { type: String },
    year: { type: String },
    majmoiKafiyat: { type: String, enum: ['Mazboot', 'Behtar', 'Monasib'], default: 'Behtar' },
    imageId: { type: String, required: true },
    imageUrl: { type: String, required: true },
    courseId: { type: String, required: true },
    uId: { type: String, required: true },
}, { timestamps: true });
module.exports = mongoose.model('Student', studentSchema);