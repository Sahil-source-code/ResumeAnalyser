require('dotenv').config()
const app=require('./src/app')
const connecttodb=require('./src/config/database')
const {resume,selfdescription,jobDescription}=require("./src/services/temp")
const generate=require("./src/services/ai.service")

connecttodb();
// generate({resume,selfdescription,jobDescription})
 

app.listen(3000,()=>{
    console.log("server is running");
})
