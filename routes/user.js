var express = require('express');
var router = express.Router();
var userhelpers=require('../helpers/userhelpers');
const verifylogin=(req,res,next)=>{
  if(req.session.loggedIn){
    next()
  }else{
    res.redirect('/login')
  }
}
/* GET home page. */
router.get('/', function(req, res, next) {
  let student=req.session.student
  console.log(student)
  res.render('index',{student});
});
router.get('/login',(req,res)=>{
  if(req.session.loggedIn)
  {
    res.redirect('/')
  }
  else{
    res.render('user/login',{"loginErr":req.session.loginErr})
    req.session.loginErr=false

  }
    
})
router.post('/login',(req,res)=>{
  userhelpers.dologin(req.body).then((response)=>{
    if(response.status){
      req.session.loggedIn=true
      req.session.student=response.student
      res.redirect('/')
    }else{
      req.session.loginErr=true
      res.redirect('/login')
    }
  })
})
router.get('/logout',(req,res)=>{
  req.session.destroy()
  res.redirect('/')
})
router.get('/user/viewprofile',verifylogin,(req,res)=>{
  let student=req.session.student
  res.render('user/viewprofile',{student})
})
router.get('/rules',(req,res)=>{
  res.render('user/rules')
})
router.get('/admission',(req,res)=>{
  res.render('user/admission')
})
router.get('/timetable',(req,res)=>{
  res.render('user/timetable')
})
router.get('/user/checkoutfood',verifylogin,(req,res)=>{
  let student=req.session.student
  res.render('user/checkoutfood',{student})
})
router.get('/user/checkstatus',verifylogin,(req,res)=>{
  let student=req.session.student
  res.render('user/checkstatus',{student})
})
router.get('/user/inout/',function(req,res){
  let student=req.session.student
  let studid=req.query.id
  let studstatus=req.query.status1
  console.log(studstatus)
  console.log(studid)
  userhelpers.setstudent(studid,studstatus).then((currentstatus)=>{
    let studname=req.query.name
    let guardmail=req.query.guardianmail
    userhelpers.mailsend(studname,studstatus,guardmail)
      res.render('user/checkstatus',{student});

    

    
    
  })
});
router.post('/checkoutfood',(req,res)=>{
  userhelpers.foodupdate(req.body).then((response)=>{
    res.redirect('/user/checkoutfood');

  })
    
});
  

module.exports = router;
