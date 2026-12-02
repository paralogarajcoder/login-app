const express =require("express")
const cors =require("cors")
const app=express();

app.use(cors())
var email="karupatti123@gmail.com"
var password=12345678

app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.post("/login",function(req,res){
    console.log(req.body.email)
    if(req.body.email === email && req.body.password == password)
    {
        res.send(true)
    }
    else{
        res.send(false)
    }
})
 

app.listen(5000,function(){
    console.log("server started...")
     
     
}) 