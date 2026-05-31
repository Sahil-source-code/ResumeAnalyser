const express=require("express")
const authMiddleware=require('../middlewares/auth.middleware')
const interviewController=require("../controllers/interview.controller")
const upload=require("../middlewares/file.middleware")

const interviewRouter=express.Router()
interviewRouter.post("/",authMiddleware.authuser,upload.single("resume"),interviewController.generateInterviewController)
interviewRouter.get("/",authMiddleware.authuser,interviewController.getInterviewReportByIdController)
interviewRouter.get("/report/:interviewId", authMiddleware.authuser, interviewController.getInterviewReportByIdController)
module.exports=interviewRouter