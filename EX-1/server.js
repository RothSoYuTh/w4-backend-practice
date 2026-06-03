import express from "express";
import logger from "./middleware/logger.js";

const app = express();
app.use(express.json());
//T1
app.use(logger);

// In-memory user store
let users = [
  { id: 1, name: "Alice Johnson", email: "alice.johnson@example.com" },
  { id: 2, name: "Bob Smith", email: "bob.smith@example.com" },
  { id: 3, name: "Charlie Lee", email: "charlie.lee@example.com" },
  { id: 4, name: "Diana Prince", email: "diana.prince@example.com" },
  { id: 5, name: "Ethan Brown", email: "ethan.brown@example.com" },
  { id: 6, name: "Fiona Garcia", email: "fiona.garcia@example.com" },
  { id: 7, name: "George King", email: "george.king@example.com" },
  { id: 8, name: "Hannah White", email: "hannah.white@example.com" },
  { id: 9, name: "Ian Black", email: "ian.black@example.com" },
  { id: 10, name: "Jane Miller", email: "jane.miller@example.com" },
  { id: 11, name: "Kyle Green", email: "kyle.green@example.com" },
  { id: 12, name: "Laura Adams", email: "laura.adams@example.com" },
  { id: 13, name: "Mike Davis", email: "mike.davis@example.com" },
  { id: 14, name: "Nina Torres", email: "nina.torres@example.com" },
  { id: 15, name: "Oscar Young", email: "oscar.young@example.com" },
  { id: 16, name: "Paula Scott", email: "paula.scott@example.com" },
  { id: 17, name: "Quentin Wright", email: "quentin.wright@example.com" },
  { id: 18, name: "Rachel Hall", email: "rachel.hall@example.com" },
  { id: 19, name: "Steve Baker", email: "steve.baker@example.com" },
  { id: 20, name: "Tina Morgan", email: "tina.morgan@example.com" },
];

//T3
app.get("/users", (req,res) =>{
  res.status(200).json(users);
})

//T4
app.get('/users/:id', (req,res) =>{
  const id = parseInt(req.params.id);

  const userById = users.find(u => u.id === id);

  if(!userById){
    return res.status(404).json({error: ` id${id} is not found!`});
  }

  res.json(userById);
})

//T5
app.post('/users', (req,res) =>{
  const {name, email} = req.body;

  if(!name || !email){
    return (
      res.status(400).json({ error: `name and email needed!`})
    )
  }
    const newUser = {
      id : users.length + 1,
      name,
      email
    }

    users.push(newUser);
    res.status(201).json(newUser);
})


// T6
app.put('/users/:id', (req,res) =>{
  const {id} = req.params;
  

  let  foundUser = users.find(user => user.id === parseInt(id));

  if(!foundUser){
   return res.status(404).json({error: `cannot find user id${id}`});
  }
  
    const {name, email} = req.body;

    if(name){foundUser.name = name};
    if(email){foundUser.email = email};
  
  res.status(200).json(foundUser);
  
});


//T7
app.delete("/users/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const userIndex = users.findIndex((u) => u.id === id);
 
  if (userIndex === -1) {
    return res.status(404).json({ error: `User with id ${id} not found` });
  }
 
  users.splice(userIndex, 1);
  res.status(204).send();
});


// Start the server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
