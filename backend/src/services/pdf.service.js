const PDFDocument=require("pdfkit")

// single column, standard fonts and real text so ATS software can read it
function buildResumePdf(data){
    return new Promise((resolve,reject)=>{
        const doc=new PDFDocument({size:"A4",margin:48})
        const chunks=[]
        doc.on("data",(chunk)=>chunks.push(chunk))
        doc.on("end",()=>resolve(Buffer.concat(chunks)))
        doc.on("error",reject)

        const heading=(text)=>{
            doc.moveDown(0.7).font("Helvetica-Bold").fontSize(12).text(text.toUpperCase())
            const y=doc.y+1
            doc.moveTo(48,y).lineTo(doc.page.width-48,y).lineWidth(0.5).stroke()
            doc.moveDown(0.4)
        }
        const body=(text)=>doc.font("Helvetica").fontSize(11).text(text)
        const bold=(text)=>doc.font("Helvetica-Bold").fontSize(11).text(text)
        const bullets=(items)=>items.forEach((item)=>body(`\u2022 ${item}`))

        doc.font("Helvetica-Bold").fontSize(20).text(data.name,{align:"center"})
        if(data.contact.length){
            doc.font("Helvetica").fontSize(11).text(data.contact.join("  |  "),{align:"center"})
        }
        if(data.summary){
            heading("Summary")
            body(data.summary)
        }
        if(data.skills.length){
            heading("Skills")
            data.skills.forEach((group)=>body(`${group.category}: ${group.items.join(", ")}`))
        }
        if(data.experience.length){
            heading("Experience")
            data.experience.forEach((job)=>{
                bold([job.title,job.organisation,job.duration].filter(Boolean).join(" | "))
                bullets(job.bullets)
                doc.moveDown(0.3)
            })
        }
        if(data.projects.length){
            heading("Projects")
            data.projects.forEach((project)=>{
                bold(project.name)
                bullets(project.bullets)
                doc.moveDown(0.3)
            })
        }
        if(data.education.length){
            heading("Education")
            data.education.forEach((item)=>{
                bold([item.degree,item.institute].filter(Boolean).join(", "))
                body([item.duration,item.details].filter(Boolean).join(" | "))
            })
        }
        if(data.achievements.length){
            heading("Achievements")
            bullets(data.achievements)
        }
        doc.end()
    })
}

module.exports=buildResumePdf
