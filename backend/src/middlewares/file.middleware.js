const multer=require("multer")
const upload=multer({
    storage:multer.memoryStorage(),
    limits:{
        fileSize:4*1024*1024//4mb
    },
    fileFilter:(req,file,cb)=>{
        if(file.mimetype==="application/pdf"){
            return cb(null,true)
        }
        const err=new Error("only PDF resumes are supported")
        err.status=400
        cb(err)
    }
})
module.exports=upload
