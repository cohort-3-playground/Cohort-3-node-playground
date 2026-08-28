// Server.js starts the server and listens for requests.
require("dotenv").config();
const app = require("./src/app");
const connectDB = require("./src/config/db");

const PORT = process.env.PORT;

connectDB();

app.listen(PORT, () => {
    console.log(`Server is running at PORT: ${PORT}`)
})

