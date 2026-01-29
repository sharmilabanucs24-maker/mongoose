const mongoose=require("mongoose")
const userschema=new mongoose.Schema({
   sname:{
   type: String,
   required:true
   },
    age:{
        type:Number,
        required:true,
        min:18,
        max:100
    },
    addr:{
        type:String,
        required:true,
        uppercase:true

    },
    insertedAt:{
        type:Date,
        default:()=>Date.now()
    },
    city:{
        type:String,
        default:"karur"
    }

})
const usrmdl=mongoose.model("insdate",userschema)
module.exports=usrmdl

