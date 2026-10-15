require('dotenv').config();
const express = require('express');
const cors = require("cors");
const compression = require("compression");
const helmet = require("helmet");
const hpp = require("hpp");
const rateLimit = require("express-rate-limit");
const app = express();
const mysql = require('mysql');

const allowedOrigins = (process.env.ALLOWED_ORIGINS || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

const corsOptions = {
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.length === 0 || allowedOrigins.includes(origin)) {
      callback(null, true);
      return;
    }
    callback(new Error("Origin not allowed by CORS"));
  },
  methods: ["GET"],
  optionsSuccessStatus: 200,
};

app.set("trust proxy", 1);
app.use(helmet());
app.use(hpp());
app.use(compression());
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: Number(process.env.RATE_LIMIT_MAX || 150),
    standardHeaders: "draft-8",
    legacyHeaders: false,
  })
);

const con = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    connectionLimit: Number(process.env.DB_CONNECTION_LIMIT || 10),
    multipleStatements: false,
  });

app.use(cors(corsOptions));
app.use(express.json({ limit: "10kb" }));

// Input validation middleware
const validateId = (req, res, next) => {
  const id = req.params.id;
  if (id && !/^\d+$/.test(id)) {
    return res.status(400).json({ error: 'Invalid ID format' });
  }
  next();
};

const validateQuery = (req, res, next) => {
  const query = req.params.query || "";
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
  const sqlSelect = "SELECT * FROM Lieux WHERE Nom LIKE ?";
  const searchTerm = `%${req.params.query || ''}%`;
  
  con.query(sqlSelect, [searchTerm], (err, result)=> {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ error: 'Database error' });
    }
    res.send(result)
  })
})

app.use((error, req, res, next) => {
  if (error.message === "Origin not allowed by CORS") {
    return res.status(403).json({ error: "CORS blocked this origin" });
  }
  return next(error);
});

app.listen(process.env.PORT || 3001, () => {
    console.log(`Server running on port ${process.env.PORT || 3001}`);
});