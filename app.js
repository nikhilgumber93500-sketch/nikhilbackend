const express = require("express");
const app = express();
const cors=require('cors')
const indexRouter=require('./Router/route')
app.use(express.json());
app.use(cors())
app.use("/",indexRouter)
app.listen(3001, () => {
  console.log("api is running on port 3001,thanku");
})