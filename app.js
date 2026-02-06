import express from 'express';
import mongoose from 'mongoose';
import userRoutes from './routes/userRoutes.js'; 
import postRoutes from './routes/postRoutes.js'; 

const app = express();
app.use(express.json());
const MONGODB_URL = 'mongodb+srv://minhdat2727_db_user:Dat%40123@mindx-cluster.zumnyox.mongodb.net/mern_assignment?appName=mindx-cluster'
// mongodb+srv://minhdat2727_db_user:2aEHGmo75qKNFsQM@cluster0.ukqu7uj.mongodb.net
// mongodb+srv://minhdat2727_db_user:2aEHGmo75qKNFsQM@mindx.odgtbhl.mongodb.net/?appName=mindx
mongoose.connect(MONGODB_URL)
.then(() => console.log("ES Module: Connected to MongoDB Atlas"))
    .catch(err => console.error("Connection error:", err));

app.use('/users', userRoutes);
app.use('/posts', postRoutes);

app.listen(8080, () => console.log("Server running on http://localhost:8080"));