const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Welcome to GnetWeb Solution API");
});

app.get("/about", (req, res) => {
  res.send("About GnetWeb Solution API");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});

// ======================= PRACTICE PURPOSES ============================================//
// const http = require("http");
// const server = http.createServer((req, res)=>{
  
//   if(req.url==="/"){
//     res.end("Home Page");
//   }

//   else if(req.url ==="/about"){
//     res.end("About Page");
//   }

//   else{
//     res.end("Page Not Found 2");
//   }
// });
// server.listen(3000);
// console.log("Server running on port 3000");
// ====================================================================//
