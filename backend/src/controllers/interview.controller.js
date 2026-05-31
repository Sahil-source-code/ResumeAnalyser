const pdfParse=require("pdf-parse")
const generateInterviewReport=require("../services/ai.service")
const interviewReportModel=require("../models/interview-report.model")
const { findOne } = require("../models/user.model")


async function generateInterviewController(req,res){
    const resumeFile=req.file
    const resumeContent = await (new pdfParse.PDFParse(Uint8Array.from(req.file.buffer))).getText()
    const {selfDescription,jobDescription}=req.body
    const interviewReportByAi=await generateInterviewReport({
        resume:resumeContent.text,
        selfDescription,
        jobDescription
    })
    const interviewReport=await interviewReportModel.create({
        user: req.user.id,
        resume:resumeContent.text,
        selfDescription,
        jobDescription,
        ...interviewReportByAi

    })
    res.status(201).json({
        message:"Interview Report Generated Successfully"
    })



}
async function getInterviewReportByIdController(req,res){
    const {interviewId}=req.params
    const interviewReport=await interviewReportModel.findOne({_id:interviewId,user:req.user.id})
    if(!interviewReport){
        return res.status(404).json({
            message:"Interview Report Not Found"
        })
    }
    res.status(200).json({
        message:"Interview report fetched successfully",
        interviewReport
    })
}
async  function getAllInterviewReportsController(req,res){
    const interviewReport=interviewReportModel.findOne({user:req.user.id}).sort({createdAt:-1}).select("-resume -selfDescription -jobDescription -__v -technicalQuestins -behavioralQuestions -skillGaps -preparationPlan  ")
     res.status(200).json({
        message: "Interview reports fetched successfully.",
        interviewReport
     })
}

module.exports={generateInterviewController,getInterviewReportByIdController,getAllInterviewReportsController}