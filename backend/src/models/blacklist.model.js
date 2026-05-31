const mongoose=require("mongoose")
const blacklisttokenschema=new mongoose.Schema({
    token:{
        type:String,
        required:[true,"tokjen uis required for blacklisting"]
    }
},{
    timestamps:true
})
const tokenblacklistmodel=mongoose.model("blacklisttokens",blacklisttokenschema)
module.exports=tokenblacklistmodel