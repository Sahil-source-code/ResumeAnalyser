const {PDFParse}=require("pdf-parse")
const mongoose=require("mongoose")
const {generateInterviewReport,generateResumeData}=require("../services/ai.service")
const buildResumePdf=require("../services/pdf.service")
const interviewReportModel=require("../models/interview-report.model")

async function extractResumeText(buffer){
    const parser=new PDFParse({data:Uint8Array.from(buffer)})
    try{
        const result=await parser.getText()
        return result.text
    }
    catch(cause){
        const err=new Error("could not read this PDF, please upload another file")
        err.status=400
        throw err
    }
    finally{
        await parser.destroy()
    }
}

function findUserReport(interviewId,userId){
    if(!mongoose.isValidObjectId(interviewId)) return null
    return interviewReportModel.findOne({_id:interviewId,user:userId})
}

async function generateInterviewController(req,res){
    const {selfDescription="",jobDescription=""}=req.body||{}
    if(!jobDescription.trim()){
        return res.status(400).json({message:"job description is required"})
    }
    const resume=req.file?await extractResumeText(req.file.buffer):""
    if(!resume.trim()&&!selfDescription.trim()){
        return res.status(400).json({message:"upload a resume or write a self description"})
    }

    const ai=await generateInterviewReport({resume,selfDescription,jobDescription})

    // map the AI response to the field names used by the model
    const interviewReport=await interviewReportModel.create({
        user: req.user.id,
        resume,
        selfDesciption:selfDescription,
        jobDescription,
        title:ai.title,
        matchscore:Math.round(Math.min(100,Math.max(0,ai.matchScore))),
        technicalquestion:ai.technicalQuestions,
        behavioralQuestion:ai.behavioralQuestions,
        skillGap:ai.skillGaps,
        preparationPlan:ai.preparationPlan.map((item)=>({
            day:item.day,
            focus:item.focus,
            tasks:item.tasks.join("\n")
        }))
    })
    res.status(201).json({
        message:"Interview Report Generated Successfully",
        interviewReport
    })
}

async function getInterviewReportByIdController(req,res){
    const interviewReport=await findUserReport(req.params.interviewId,req.user.id)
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

async function getAllInterviewReportsController(req,res){
    const interviewReports=await interviewReportModel
        .find({user:req.user.id})
        .sort({createdAt:-1})
        .select("title matchscore createdAt")
    res.status(200).json({
        message: "Interview reports fetched successfully.",
        interviewReports
    })
}

async function generateResumePdfController(req,res){
    const report=await findUserReport(req.params.interviewId,req.user.id)
    if(!report){
        return res.status(404).json({message:"Interview Report Not Found"})
    }
    const data=await generateResumeData({
        resume:report.resume,
        selfDescription:report.selfDesciption,
        jobDescription:report.jobDescription
    })
    const pdf=await buildResumePdf(data)
    res.set({
        "Content-Type":"application/pdf",
        "Content-Disposition":`attachment; filename="resume_${report._id}.pdf"`
    })
    res.send(pdf)
}

module.exports={
    generateInterviewController,
    getInterviewReportByIdController,
    getAllInterviewReportsController,
    generateResumePdfController
}
