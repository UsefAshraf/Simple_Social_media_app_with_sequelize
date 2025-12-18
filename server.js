const db = require('./models');
const app = require("./app");

app.listen(3000,`127.0.0.1`,async() => {
    console.log("Server is running on port 3000");
    try{
        await db.sequelize.authenticate();
        console.log("Database connected");
    }catch(error){
        console.log(error);
    }
});
