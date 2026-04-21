import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import statsRoutes from './routes/stats.js'
import process from 'node:process';
const app = express()

app.use(cors())
app.use(express.json())
app.use('/stats', statsRoutes)

const PORT = process.env.PORT || 3001

app.listen(PORT, () => {
    console.log(`server running on port: ${PORT}`)
})