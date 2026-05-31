const mongoose=require("mongoose")

const technicalQuestionsSchema=new mongoose.Schema({
    question:{
        type:String,
        require:[true,"technicalquestion is requires"]
    },
    intention:{
        type:String,
        require:[true,"intention is required"]
    },
    answer:{
        type:String,
        require:[true,"Answer is required"]
    }

},{
    _id:false
})

const behaviouralquestionschema=new mongoose.Schema({
       question:{
        type:String,
        require:[true,"technicalquestion is requires"]
    },
    intention:{
        type:String,
        require:[true,"intention is required"]
    },
    answer:{
        type:String,
        require:[true,"Answer is required"]
    }

},{
    _id:false
})
const skillGapSchema=new mongoose.Schema({
    skill:{
        type:String,
        enum:["low","medium","high"],
        require:[true,"severity is required"]
    }
},{
    _id:false
})
const preparationplanSchema=new mongoose.Schema({
    day:{
        type:Number,
        require:[true,"day is required"]
    },
    focus:{
        type:String,
        require:[true,"Focus is required"]
    },
    tasks:{
        type:String,
        require:[true,"Tasks is required"]
    }
})
const interviewreportschema=new mongoose.Schema({
    jobDescription:{
        type:String,
        require:[true,"jobdescription is required"]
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