import express from 'express';
const app = express();

import notesRouter from './routes/notes.js';


import dotenv from 'dotenv';
dotenv.config();


app.use(express.json());

app.use("/notes", notesRouter);


app.listen(3000, () => {
  console.log('Server is running on port 3000');
})