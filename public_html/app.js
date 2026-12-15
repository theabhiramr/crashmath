const express = require("express");
const wolframRoute = require("./route");

const app = express();

app.use("/wolfram", wolframRoute);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
