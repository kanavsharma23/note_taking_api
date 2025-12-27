import {Router} from 'express';
import dotenv from 'dotenv';
dotenv.config();
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
import fs from 'fs';
import path from 'path';
import { checkGrammar } from '../services/grammar.js';
import { renderMarkdownToHTML } from '../services/markdown.js';
const router = Router();
const NOTES_FILE = "./src/data/notes.json";

const readNotes = () => {
  fs.existsSync(NOTES_FILE)
    ? JSON.parse(fs.readFileSync(NOTES_FILE))
    : [];
}

const saveNotes = (notes) => {
  fs.writeFileSync(NOTES_FILE, JSON.stringify(notes, null, 2));
}

router.post("/", (req,res)=>{
  const content = req.body.content;

  if(!content){
    return res.status(400).json({error: "Content is required"});
  }

  const notes = readNotes();
  const note = {
    id: Date.now().toString(),
    content: content,

  };

  notes.push(note);
  saveNotes(notes);

  res.status(200).json(note);
});

router.get("/", (req,res) => {
  const notes = readNotes();
  res.status(200).json(notes);
});

router.get("/:id", (req,res) => {
  const id = req.params.id;
  const notes = readNotes();
  for(let i = 0; i < notes.length; i++){
    if(notes[i].id === id){
      return res.status(200).json(notes[i]);
    }
  }
});



router.post("/grammar", async (req,res) => {
  const content = req.body.content;
  if(!content){
    return res.status(400).json({error: "Content is required"});
  }

  const fixed = await checkGrammar(content, OPENAI_API_KEY);
  res.json({fixedContent: fixed});
});

router.get("/:id/render", (req,res) => {
  const id = req.params.id;
  const notes = readNotes();
  const note = notes.find(n => n.id === id);
  if(!note){
    return res.status(404).json({error: "Note not found"});
  }
  const html = renderMarkdownToHTML(note.content);
  res.status(200).send(html);
})

export default router;