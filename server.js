const express = require("express");
const axios = require("axios");
const jphClient = require("./clients/jphClient")

const PORT = 3000;

const app = express();

app.get("/", (req, res) => {
  res.send("Root Route!");
});

// ------------------
// fun fact api
app.get("/api/fun-fact", async (req, res) => {
  // use axios to send a GET request
  try {
    const response = await jphClient.get(
      "/api/v2/facts/random"
    );
    res.json({"fact": response.data});
  } catch (error) {
    if (error.response) {
      console.log("API Error: ", error.response, error.response.data);
      res
        .status(error.response.status)
        .json({ message: "Error fetching data from external API." });
    } else {
      console.error("Network Error: ", error.message);
      res.status(500).json({ message: "A network error occured." });
    }
  }
});

// ------------------

// run server
app.listen(PORT, () => {
  console.log(`Server running on port: ${PORT}`);
});
