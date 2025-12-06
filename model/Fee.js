const mongoose = require('mongoose');

const feeSchema = new mongoose.Schema({
    _id: mongoose.Types.ObjectId,
    fullName: { type: String, required: true },
    phone: { type: String, required: true },
    courseId: { type: String, required: true },
    uId: { type: String, required: true },
    attendance: [{ type: String, default: '' }],
    totalAttendance: [{ type: String, default: '' }],
    ashbakManzil: [{ type: String, default: '' }],
    akhlaqShikayat: [{ type: String, default: '' }],
    // month: { type: String, required: true },    // "January", "February", etc.
    // year: { type: String, required: true },     // "2025", "2026", etc.



}, { timestamps: true });
module.exports = mongoose.model('Fee', feeSchema);



// const mongoose = require('mongoose');

// const feeSchema = new mongoose.Schema({
//     _id:mongoose.Types.ObjectId,
//    fullName:{type:String,required:true},
//     phone:{type:String,required:true},
//      courseId:{type:String,required:true},
//      uId:{type:String,required:true},
//      amount:{type:Number,required:true},
//      remarks:{type:String,required:true},
// },{ timestamps: true });
// module.exports = mongoose.model('Fee',feeSchema);