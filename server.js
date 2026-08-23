// Server.js starts the server and listens for requests.

const app = require("./src/app");
const connectDB = require("./src/config/db");

const PORT = 3000;

connectDB();

app.listen(PORT, () => {
    console.log(`Server is running at PORT: ${PORT}`)
})

