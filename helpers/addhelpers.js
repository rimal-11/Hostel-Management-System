var db = require('../config/connection')
var collection = require('../config/collection')
const bcrypt=require('bcrypt')
var objectId=require('mongodb').ObjectID
const salt=10
module.exports = {
    addstudent: (studentdata) => {

        console.log(studentdata);
        return new Promise(async(resolve,reject)=>{
            studentdata.password=await bcrypt.hash(studentdata.password,salt)
            db.get().collection('student').insertOne(studentdata).then((data) => {
            resolve(data.ops[0])
        })

        })

        
    },
    getstudent: () => {
        return new Promise(async (resolve, reject) => {
            let students = await db.get().collection('student').find().toArray()
            resolve(students)
        })
    },deletestudent:(studid)=>{
        return new Promise((resolve,reject)=>{
            console.log(studid)
            console.log(objectId(studid))
            db.get().collection('student').removeOne({_id:objectId(studid)}).then((response)=>{
                resolve(response)
            })

        })
        

    },
    getonestudent:(studid)=>{
        return new Promise(async (resolve, reject) => {
            let studentone = await db.get().collection('student').findOne({_id:objectId(studid)})
            resolve(studentone)
        })
    },
    updatestudent:(studid,studdata)=>{
        return new Promise((resolve,reject)=>{
            db.get().collection('student').updateOne({_id:objectId(studid)},{
                $set:{
                    id:studdata.id,
                    name:studdata.name,
                    dob:studdata.dob,
                    mobile:studdata.mobile,
                    email:studdata.email,
                    address:studdata.address,
                    state:studdata.state,
                    city:studdata.city,
                    pin:studdata.pin,
                    sem:studdata.sem,
                    branch:studdata.branch,
                    rollno:studdata.rollno,
                    room:studdata.room,
                    guardianname:studdata.guardianname,
                    guardianmobile:studdata.guardianmobile,
                    guardianemail:studdata.guardianemail

                }
            }).then((response)=>{
                resolve()
            })
        })

    },
    getfood: () => {
        return new Promise(async (resolve, reject) => {
            let c1 = await db.get().collection('foodtable').count({"breakfast":"NO"})
            let c2= await db.get().collection('foodtable').count({"lunch":"NO"})
            let c3=await db.get().collection('foodtable').count({"snacks":"NO"})
            let c4=await db.get().collection('foodtable').count({"dinner":"NO"})
            const count={
                breakfast:c1,
                lunch:c2,
                snacks:c3,
                dinner:c4
            }
            console.log(count)


            resolve(count)
        })
    }

}