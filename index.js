require('dotenv').config();
const express = require('express');
const connectMongoDb = require('./connection');
const userRouter = require('./routes/user');

const PORT = Number(process.env.PORT) || 8000;
const app = express();

// Middlewares
app.use(express.json());
app.use('/users', userRouter);

connectMongoDb(process.env.MONGO_URI)
    .then(() => {
        console.log('MongoDb connected');
        app.listen(PORT, () => console.log(`Server started at PORT : ${PORT}`));
    })
    .catch((err) => {
        console.log(`Connection failed. Error : ${err}`);
        process.exit(1);
    });



