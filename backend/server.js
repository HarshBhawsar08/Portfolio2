import express from 'express';
import ConnectDb from './ConnectDb.js';
import router from './routes/contactRoute.js';
   

const port = 5000;
const app = express();

ConnectDb();
import cors from 'cors'; 
app.use(cors());
app.use(express.json());

app.use("/api", router);    

app.listen(port, () => {
    console.log(`server at running http://localhost:${port}`);
});