const express = require('express');
const connectMongoDb = require('./connection');

const PORT = 8000;
const app = express();

connectMongoDb('mongodb://127.0.0.1:27017/userDB')
    .then(() => {
        console.log('MongoDb connected');
        app.listen(PORT, () => console.log(`Server started at PORT : ${PORT}`));
    })
    .catch((err) => {
        console.log(`Connection failed. Error : ${err}`);
        process.exit(1);
    });




