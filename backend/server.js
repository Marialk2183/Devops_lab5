const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const app = express()
app.use(cors())
app.use(express.json())

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })

const UserSchema = new mongoose.Schema({ name: String, email: String })
const User = mongoose.model("User", UserSchema)

app.post("/api/users", async (req, res) => {
  const user = new User(req.body)
  await user.save()
  res.send(user)
})

app.get("/api/users", async (req, res) => {
  const users = await User.find()
  res.send(users)
})

app.listen(5000, () => console.log("Backend running on port 5000"))
