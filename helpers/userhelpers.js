var db = require('../config/connection')
var collection = require('../config/collection')
const bcrypt = require('bcrypt')
var objectId=require('mongodb').ObjectID
const nodemailer = require("nodemailer");
const transporter = nodemailer.createTransport({
   service: "gmail",
   auth: {
      user: "-----------", //add the mail id
      pass: "-----------"  //add the password of nodemailer auth
   }
});

module.exports = {
    dologin: (userdata) => {
        return new Promise(async (resolve, reject) => {
            let loginstatus = false
            let response = {}
            let student = await db.get().collection('student').findOne({ id: userdata.id })
            if (student) {
                await bcrypt.compare(userdata.password, student.password).then((status) => {
                    if (status) {
                        console.log('login success')
                        response.student=student
                        response.status=true
                        resolve(response)

                    }
                    else {
                        console.log('login failed')
                        resolve({status:false})
                    }
                })
            } else {
                console.log('login failed')
                resolve({status:false})
            }
        })
    },
    setstudent:(studid,studstatus)=>{
        return new Promise((resolve,reject)=>{
            db.get().collection('student').updateOne({_id:objectId(studid)},{
                $set:{
                    status:studstatus,
                    time:Date()

                }
            }).then((response)=>{
                if(studstatus=="checkedout"){
                    currentstatus=false
                    resolve(currentstatus)
                }
                else{
                    currentstatus=true
                    resolve(currentstatus)
                }
                
            })
        })

    },
    foodupdate:(fooddata) => {

        console.log(fooddata);
        return new Promise(async(resolve,reject)=>{
            
            db.get().collection('foodtable').insertOne(fooddata).then((data) => {
            resolve(data.ops[0])
        })

        })

        
    },
    mailsend:(studname,studstatus,guardmail)=>{
        const mailOptions = {
            from: {
             name:'HOSTEL MANAGEMENT',
             address:"---------------"},// add the mail id
            to: guardmail ,
            subject: "Student Status",
            text: 'hi',
            html: "Your ward "+studname+" has just "+studstatus+"."
         };
         transporter.sendMail(mailOptions, function(error, info){
            if(error){
               console.log(error);
            }else{
               console.log("Email sent: " + info.response);
            }
         });
         
        
    }
}