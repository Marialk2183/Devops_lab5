import { useState, useEffect } from "react"

function App() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [users, setUsers] = useState([])

  const handleSubmit = async (e) => {
    e.preventDefault()
    await fetch("http://localhost:5000/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email })
    })
    setName("")
    setEmail("")
    fetchUsers()
  }

  const fetchUsers = async () => {
    const res = await fetch("http://localhost:5000/api/users")
    const data = await res.json()
    setUsers(data)
  }

  useEffect(() => { fetchUsers() }, [])

  return (
    <div>
      <h1>User Form</h1>
      <form onSubmit={handleSubmit}>
        <input value={name} onChange={e => setName(e.target.value)} placeholder="Name" />
        <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" />
        <button type="submit">Submit</button>
      </form>
      <h2>Users</h2>
      <ul>
        {users.map((u, i) => <li key={i}>{u.name} - {u.email}</li>)}
      </ul>
    </div>
  )
}

export default App
