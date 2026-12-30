const mongoose=require("mongoose")

const technicalQuestionsSchema=new mongoose.Schema({
    question:{
        type:String,
        required:[true,"technicalquestion is requires"]
    },
    intention:{
        type:String,
        required:[true,"intention is required"]
    },
    answer:{
        type:String,
        required:[true,"Answer is required"]
    }

},{
    _id:false
})

const behaviouralquestionschema=new mongoose.Schema({
       question:{
        type:String,
        required:[true,"technicalquestion is requires"]
    },
    intention:{
        type:String,
        required:[true,"intention is required"]
    },
    answer:{
        type:String,
        required:[true,"Answer is required"]
    }

},{
    _id:false
})
const skillGapSchema=new mongoose.Schema({
    skill:{
        type:String,
        required:[true,"skill is required"]
    },
    severity:{
        type:String,
        enum:["low","medium","high"],
        required:[true,"severity is required"]
    }
},{
    _id:false
})
const preparationplanSchema=new mongoose.Schema({
    day:{
        type:Number,
        required:[true,"day is required"]
    },
    focus:{
        type:String,
        required:[true,"Focus is required"]
    },
    tasks:{
        type:String,
        required:[true,"Tasks is required"]
    }
})
const interviewreportschema=new mongoose.Schema({
    jobDescription:{
        type:String,
        required:[true,"jobdescription is required"]
    },
    resume:{
        type:String,
    },
    selfDesciption:{
        type:String,
    },
    matchscore:{
        type:Number,
        min:0,
        max:100,
    },
    technicalquestion:[technicalQuestionsSchema],
    behavioralQuestion:[behaviouralquestionschema],
    skillGap:[skillGapSchema],
    preparationPlan:[preparationplanSchema],
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"users"
    },
    title:{
        type:String,
        required:[true,"JobTitle id Required"]

    }

},{
    timestamps:true
})


const interviewReportModel=mongoose.model("InterviewReport",interviewreportschema)
module.exports=interviewReportModel