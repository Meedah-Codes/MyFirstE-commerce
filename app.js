const express = require("express");
const port = 5000;
const app = express();
app.use(express.json());

app.listen(port, () => {
  console.log(`App is listening to port: ${port}`);
});
