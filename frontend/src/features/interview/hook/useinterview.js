import { getAllInterviewReports, generateInterviewReport,getinterviewReportById } from "../pages/services/interview.api"
import { useContext, useEffect } from "react"
import { InterviewContext } from "../interview.context"
import { useParams } from "react-router-dom"


export const useInterview = () => {

    const context = useContext(InterviewContext)
    const { interviewId } = useParams()

    if (!context) {
        throw new Error("useInterview must be used within an InterviewProvider")
    }

    const { loading, setloading, report, setreport, Reports, setReports } = context

    const generateReport = async ({ jobDescription, selfDescription, resumeFile }) => {
        setloading(true)
        let response = null
        try {
            response = await generateInterviewReport({ jobDescription, selfDescription, resumeFile })
            setreport(response.interviewReport)
        } catch (error) {
            console.log(error)
        } finally {
            setloading(false)
        }

        return response.interviewReport
    }

    const getReportById = async (interviewId) => {
        setloading(true)
        let response = null
        try {
            response = await getinterviewReportById(interviewId)
            setreport(response.interviewReport)
        } catch (error) {
            console.log(error)
        } finally {
            setloading(false)
        }
        return response?.interviewReport || null
    }

    const getReports = async () => {
        setloading(true)
        let response = null
        try {
            response = await getAllInterviewReports()
            setReports(response.interviewReports)
        } catch (error) {
            console.log(error)
        } finally {
            setloading(false)
        }

        return response?.interviewReports || []
    }

    // const getResumePdf = async (interviewReportId) => {
    //     setLoading(true)
    //     let response = null
    //     try {
    //         response = await generateResumePdf({ interviewReportId })
    //         const url = window.URL.createObjectURL(new Blob([ response ], { type: "application/pdf" }))
    //         const link = document.createElement("a")
    //         link.href = url
    //         link.setAttribute("download", `resume_${interviewReportId}.pdf`)
    //         document.body.appendChild(link)
    //         link.click()
    //     }
    //     catch (error) {
    //         console.log(error)
    //     } finally {
    //         setLoading(false)
    //     }
    // }

    useEffect(() => {
        if (interviewId) {
            getReportById(interviewId)
        } else {
            getReports()
        }
    }, [ interviewId ])

    return { loading, report, Reports, generateReport, getReportById, getReports }

}