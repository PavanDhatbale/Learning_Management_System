import express from 'express'
import dotenv from 'dotenv'
import connectDB from './utils/db.js'
import userRoute from "./routes/user.route.js"
import cookieParser from 'cookie-parser'
import courseRoute from './routes/course.route.js'
import cors from 'cors'
// import mediaRoute from './routes/media.route.js'
import mediaRoute from './routes/media.route.js'


dotenv.config()
const app=express()

const PORT=process.env.PORT || 3000

// default middleware
app.use(express.json())
app.use(cookieParser())
app.use(express.urlencoded({extended:true}))
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))

//apis
app.use("/api/v1/user",userRoute)
app.use("/api/v1/course",courseRoute)
app.use("/api/v1/media",mediaRoute)
//  http://localhost:8000/api/v1/user/register

app.listen(PORT,()=>{
    connectDB()
    console.log(`Server listen at port ${PORT}`)
})