require('dotenv').config();
const express = require('express')
const bodyParser = require("body-parser");
const cors = require("cors");
const app = express();
var mysql = require('mysql');

var con = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
  
  });

app.use(cors())
app.use(express.json())

// Input validation middleware
const validateId = (req, res, next) => {
  const id = req.params.id;
  if (id && !/^\d+$/.test(id)) {
    return res.status(400).json({ error: 'Invalid ID format' });
  }
  next();
};

const validateQuery = (req, res, next) => {
  const query = req.params.query;
  if (query && query.length > 100) {
    return res.status(400).json({ error: 'Query too long' });
  }
  next();
};

app.get("/getData", (req, res) =>{
    
  const sqlSelect = "SELECT * FROM Lieux";
  con.query(sqlSelect, (err, result)=> {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ error: 'Database error' });
    }
    res.send(result)
  });
});

app.get("/getData/:id", validateId, (req,res)=>{
  const sqlSelect = "SELECT * FROM Lieux WHERE Id = ?";
  con.query(sqlSelect, [req.params.id], (err, result)=> {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ error: 'Database error' });
    }
    res.send(result)
  })
})

app.get("/getData/Recherche/:query?", validateQuery, (req, res)=>{
  let sqlSelect;
  console.log(req.params);
      
  sqlSelect = "SELECT * FROM Lieux WHERE Nom LIKE ?";
  const searchTerm = '%' + req.params.query + '%';
  console.log("TRUE");
  console.log(req.params);
  
  con.query(sqlSelect, [searchTerm], (err, result)=> {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ error: 'Database error' });
    }
    res.send(result)
  })
})

app.listen(process.env.PORT || 3001, () => {
    console.log(`Server running on port ${process.env.PORT || 3001}`)
})