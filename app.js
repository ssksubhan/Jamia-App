const express =require('express');
const app = express();
const mongoose = require('mongoose')
const bodyParser = require('body-parser');
const fileUpload = require('express-fileupload')


//user sig log batch student fee
const userRoute = require('./routes/user')
const courseRoute = require('./routes/course')
const studentRoute = require('./routes/student')
const feeRoute = require('./routes/fee');
const cors = require('cors');



mongoose.connect('mongodb+srv://sbs:3113494@sbs.uiii2ku.mongodb.net/?appName=sbs')
.then(()=>{
    console.log('connected database')
})
.catch(err=>{
    console.log(err);
    
});

app.use(bodyParser.json());
app.use(cors())

// ✅ Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // <--- یہ شامل کرو تاکہ form-data handle ہو
app.use(fileUpload({
  useTempFiles: true,
  tempFileDir: '/tmp/'
}));


//baseurl/user
app.use('/user', userRoute)
app.use('/course', courseRoute)
app.use('/student', studentRoute)
app.use('/fee', feeRoute)

app.use((req,res)=>{res.status(404).json({
    msg:'bad request'
    })
})

module.exports = app