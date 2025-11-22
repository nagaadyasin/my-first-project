const express = require("express");
const cors = require("cors");
const cats = require("../cats.json");
const app = express();
app.use(cors)
app.get("/cat", (req, res) => {
 res.json(cats)
});
app.listen(9000, () => {
  console.log("listen");
});
