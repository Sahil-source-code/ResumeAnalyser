const express=require('express');
const app=express();
const cors=require("cors")
const cookieParser=require('cookie-parser')
app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin:process.env.CLIENT_URL||"http://localhost:5173",
    credentials:true
}))

//require all the routes here
const authrouter=require('./routes/auth.routes')
const interviewRouter=require("./routes/interview.routes")


/**
 * using all the routes here
 */
app.use("/api/auth",authrouter)
app.use("/api/interview",interviewRouter)
/**
 * error handler (Express 5 forwards errors from async controllers here)
 */
app.use((err,req,res,next)=>{
    console.log(err)
    if(err.name==="MulterError"){
        return res.status(400).json({message: err.code==="LIMIT_FILE_SIZE"?"resume must be smaller than 4MB":err.message})
    }
    const status=err.status===400?400:500
    res.status(status).json({message: status===400?err.message:"something went wrong, please try again"})
})

module.exports=app;
