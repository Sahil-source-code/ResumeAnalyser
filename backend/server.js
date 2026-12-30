require('dotenv').config()
const app=require('./src/app')
const connecttodb=require('./src/config/database')

const PORT=process.env.PORT||3000
const missing=["MONGO_URI","JWT_SECRET","GOOGLE_GENAI_API_KEY"].filter((key)=>!process.env[key])

if(missing.length){
    console.log(`missing environment variables: ${missing.join(", ")}`)
    process.exit(1)
}

connecttodb().then(()=>{
    app.listen(PORT,()=>{
        console.log(`server is running on port ${PORT}`);
    })
})
