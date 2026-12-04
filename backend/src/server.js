import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import path from "path"

import { connectDB } from "./config/db.js"
import notesRoutes from "./routes/notesRoutes.js"
import rateLimiter from "./middleware/rateLimiter.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT
const __dirname = path.resolve()

//middleware
app.use(express.json())
if(process.env.NODE_ENV !== 'production')
    app.use(cors())
app.use(rateLimiter)

app.use("/api/notes", notesRoutes);

if(process.env.NODE_ENV === 'production'){
    app.use(express.static(path.join(__dirname, "../frontend/dist")))
    
    app.get("/{*splat}", (req, res) => {
        res.sendFile(path.join, __dirname, "../frontend", "dist", "index.html")
    })
}


connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server started on port: ${PORT}`)
    })
})
