require("dotenv").config();
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const db = require("./models");

const app = express();
app.use(cors());
app.use(bodyParser.json());

db.sequelize.sync({ alter: true }).then(() => {
  console.log("Database synchronized");
});

const authRoutes = require("./routes/auth.routes");
app.use("/auth", authRoutes);

// //users
// app.get("/users", (req, res) =>{
//     db.query(`SELECT * FROM users` , (err, result) => {
//         if (err) return res.status(500).send(err);
//         res.send(result);
//     })
// })

//Sign Up
// app.post("/signup", (req, res) => {
//     const {username, password} = req.body;
//     db.query('INSERT INTO users (username, password) VALUES (?, ?)' ,[username, password], (err, result) => {
//         if (err) return res.status(500).json({ success: false, message: 'Signup failed', error: err.message });
//         res.json({success:true , message:'User signup successful' }) ;
//     });
// });

// //login
// app.post("/login", (req, res) => {
//     const {username, password} = req.body;
//     db.query('SELECT * FROM users WHERE username = ? AND password = ?' ,[username, password], (err, result) => {
//         if (err) return res.status(500).json({ success: false, message: 'Login failed', error: err.message });

//         if (result && result.length > 0) res.json({success: true , message:'User login successful'});
//         else res.json({success:false , message:'Invalid username or password' }) ;
//     });
// });

app.listen(3000, () => {
  console.log("Server started on port 3000");
});
