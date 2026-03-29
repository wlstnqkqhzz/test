"use strict";

const app = require("../app");
const dotenv = require("dotenv");

dotenv.config();

const Port = process.env.PORT;

app.listen(Port, function(){
    console.log("서버 가동");
});