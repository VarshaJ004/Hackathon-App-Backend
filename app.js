const express = require("express")
const cors = require("cors")
const mongoose = require("mongoose")

const app = express()

app.use(cors())
app.use(express.json())

mongoose.connect(
  "mongodb://varsha:toby@ac-yxikmiq-shard-00-00.6mkv1sb.mongodb.net:27017,ac-yxikmiq-shard-00-01.6mkv1sb.mongodb.net:27017,ac-yxikmiq-shard-00-02.6mkv1sb.mongodb.net:27017/hackathon?ssl=true&replicaSet=atlas-4fm5bt-shard-0&authSource=admin&appName=Cluster0"
)
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

const Team = mongoose.model("Team", new mongoose.Schema(
{
    teamId: String,
    teamName: String,
    teamLeaderName: String,
    leaderEmail: String,
    leaderPhone: String,
    collegeName: String,
    numberOfMembers: String,
    projectTitle: String,
    problemStatementTrack: String,
    technologyStack: String,
    mentorName: String,
    registrationDate: String,
    table: String
}
))

app.get("/test", (request, response) => {
    response.send("Hello")
})

// View All Teams API
app.get("/view-team", async (request, response) => {
    const teams = await Team.find()
    response.json(teams)
})

// Add Team API
app.post("/add-team", async (request, response) => {
    await Team.create(request.body)
    response.json({ "status": "success" })
})

app.listen(3001, () => {
    console.log("Server Started")
})