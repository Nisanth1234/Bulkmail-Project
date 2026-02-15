const express=require("express")
const cors=require("cors")
const app=express()
app.use(express.json())
app.use(cors())
const mongoose=require("mongoose")
const nodemailer = require("nodemailer");

mongoose.connect("mongodb://127.0.0.1:27017/passkey").then(()=>{
    console.log("DB connected...")
}).catch(function(){
        console.log("Failed to connect")
    })
const credential=mongoose.model("credential",{},"bulkmail")




app.post("/sendmail",function(req,res){
    var msg=req.body.msg
    var emailList=req.body.emailList
  credential.find().then((data)=>{
    console.log(data[0].toJSON())
    const transporter = nodemailer.createTransport({
    service:"gmail",
  auth: {
    user: data[0].toJSON().user,
    pass: data[0].toJSON().pass,
    
  },
});
  new Promise(async function(resolve,reject){
 try{
      for(var i=0;i<emailList.length;i++){
              await  transporter.sendMail(
    {
        from:"c49677443@gmail.com",
        to:emailList[i],
        subject:"A message from bulkmail",
        text:msg
    }
   )
     console.log("email sended sucessfully"+emailList[i])
    }
    resolve("sucess")
  }
  catch(error){
  reject("fail")
  }

}).then(function(){
    res.send(true)
}).catch(()=>{
    res.send(false)
})


}).catch((error)=>{
   console.log(error)
})

    })
 

app.listen(5000,function(){
    console.log("Server started.....")
})