import express from "express";
import axios from "axios";
import cors from 'cors';

const app1 = express();
app1.use(cors());

app1.get("/api/products", async (req, res) => {
  try {
    const fdata = await axios.get("https://fakestoreapi.com/products");
    res.json(fdata.data);         
  } catch (error) {
    console.error("Error fetching data:", error.message);
    res.status(500).send("Error fetching products");
  }
});
    

const server = app1.listen(3000, () => {
  console.log(`Running on : ${server.address().port}`);
});