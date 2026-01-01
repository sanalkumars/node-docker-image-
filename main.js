const express = require("express");

const app = express();

const PORT = process.env.PORT || 8080;

app.get("/", (req, res) => {
    return res.json({
        message: "Hi this is from the dockerized nodejs server"
    });
});

app.listen(PORT, () => {
    console.log(`Server started running at ${PORT}`);
});