const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/register", (req, res) => {

    const volunteer = req.body;

    let volunteers = [];

    if (fs.existsSync("volunteers.json")) {
        volunteers = JSON.parse(
            fs.readFileSync("volunteers.json")
        );
    }

    volunteers.push(volunteer);

    fs.writeFileSync(
        "volunteers.json",
        JSON.stringify(volunteers, null, 2)
    );

    console.log(volunteer);

    res.json({
        message: "Volunteer Registered Successfully"
    });

});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});