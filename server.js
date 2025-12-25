import express from "express";

const app = express();
const PORT = 3000;

app.use(express.json());

// DATA SIMULASI
let users = [
  {
    id: 1,
    name: "robbi idham fawaid",
    email: "robbi123@gmail.com",
  },
  {
    id: 2,
    name: "joko widodo",
    email: "jokowi@gmail.com",
  },
  {
    id: 3,
    name: "waluyo",
    email: "waluyo@gmail.com",
  },
];

// METHOD GET
app.get("/users", (req, res) => {
  res.json(users);
});

app.get("/users/:id", (req, res) => {
  const id = req.params.id;
  const user = users.find((user) => user.id == id);

  if (!user) {
    return res.status(404).json({ msg: "User not found" });
  }

  res.json(user);
});

app.listen(3000, () => console.log(`Server running on port ${PORT}`));
