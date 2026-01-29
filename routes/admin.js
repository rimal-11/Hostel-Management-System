var express = require('express');
var router = express.Router();
var addhelpers=require('../helpers/addhelpers');
const { helpers } = require('handlebars');
/* GET users listing. */
router.get('/', function(req, res, next) {
  res.render('admin/admin-home',{admin:true});
});
router.get('/admin-rules',function(req,res){
  res.render('admin/admin-rules',{admin:true});
});
router.get('/admin-add',function(req,res){
  res.render('admin/admin-add',{admin:true});
})
router.get('/admin-view',function(req,res){
  addhelpers.getstudent().then((students)=>{
    res.render('admin/admin-view',{admin:true,students});

  })
  
});
router.get('/admin-food',function(req,res){
  addhelpers.getfood().then((count)=>{
    res.render('admin/admin-food',{admin:true,count});

  })
 
})
router.post('/admin-add',(req,res)=>{
  addhelpers.addstudent(req.body).then((response)=>{
    res.render("admin/admin-add",{admin:true});

  })
    
})
router.get('/admin-profiles/:id',(req,res)=>{
  let studid=req.params.id
  console.log(studid)

  addhelpers.getonestudent(studid).then((studentone)=>{
    res.render('admin/admin-profiles',{admin:true,studentone});

  })
  
});
router.get('/admin-delete/:id',(req,res)=>{
  let studid=req.params.id
  console.log(studid)

  addhelpers.deletestudent(studid).then((response)=>{
    res.redirect('/admin/admin-view');

  })
  
});
router.get('/admin-edit/:id',async(req,res)=>
{
  let studentone=await addhelpers.getonestudent(req.params.id)
  res.render('admin/admin-edit',{admin:true,studentone})
})
router.post('/admin-edit/:id',(req,res)=>{
  addhelpers.updatestudent(req.params.id,req.body).then(()=>{
    res.redirect('/admin/admin-view')
  })
})



module.exports = router;
