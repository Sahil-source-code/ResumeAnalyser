import { getAllInterviewReports, generateInterviewReport, getinterviewReportById, generateResumePdf } from "../pages/services/interview.api"
import { useContext, useEffect, useState } from "react"
import { InterviewContext } from "../interview.context"
import { useParams } from "react-router-dom"


export const useInterview = () => {

    const context = useContext(InterviewContext)
    const { interviewId } = useParams()
    const [downloading, setdownloading] = useState(false)

    if (!context) {
        throw new Error("useInterview must be used within an InterviewProvider")
    }

    const { loading, setloading, report, setreport, Reports, setReports, error, seterror } = context

    const messageFrom = (err) => err.response?.data?.message || "Something went wrong. Please try again."

    const generateReport = async ({ jobDescription, selfDescription, resumeFile }) => {
        setloading(true)
        seterror("")
        try {
            const response = await generateInterviewReport({ jobDescription, selfDescription, resumeFile })
            setreport(response.interviewReport)
            return response.interviewReport
        } catch (err) {
            seterror(messageFrom(err))
            return null
        } finally {
            setloading(false)
        }
    }

    const getReportById = async (interviewId) => {
        setloading(true)
        seterror("")
        try {
            const response = await getinterviewReportById(interviewId)
            setreport(response.interviewReport)
            return response.interviewReport
        } catch (err) {
            seterror(messageFrom(err))
            return null
        } finally {
            setloading(false)
        }
    }

    const getReports = async () => {
        try {
            const response = await getAllInterviewReports()
            setReports(response.interviewReports)
            return response.interviewReports
        } catch (err) {
            console.log(err)
            return []
        }
    }

    const getResumePdf = async (interviewReportId) => {
        setdownloading(true)
        seterror("")
        try {
            const blob = await generateResumePdf(interviewReportId)
            const url = window.URL.createObjectURL(blob)
            const link = document.createElement("a")
            link.href = url
            link.setAttribute("download", `resume_${interviewReportId}.pdf`)
            document.body.appendChild(link)
            link.click()
            link.remove()
            window.URL.revokeObjectURL(url)
        } catch (err) {
            console.log(err)
            seterror("Could not generate the resume. Please try again.")
        } finally {
            setdownloading(false)
        }
    }

    useEffect(() => {
        seterror("")
        if (interviewId) {
            getReportById(interviewId)
        } else {
            getReports()
        }
    }, [ interviewId ])

    return { loading, report, Reports, error, downloading, generateReport, getReportById, getReports, getResumePdf }

}
