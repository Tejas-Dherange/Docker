import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send({ status: 200, message: "Server is healthy" });
});

app.listen(PORT, () => {
  console.log(`App is listening on port ${PORT}`);
});
