const mongoose=require("mongoose")

const User=require("./usermodel")
mongoose.connect("mongodb://127.0.0.1:27017/sharmila").then(()=>{
    console.log("connection success using Mongoose Library")
}
).catch(()=>{
    console.log("error connection")
}
)
const myinp=new User({
    sname:"Abishek",
    age:60,
    addr:"7/63,Thanthonimalai,karur"
})

myinp.save().then(()=>{
    console.log("connection success")
}).catch((err)=>{
    console.log("error",err)
})
