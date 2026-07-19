import express from 'express';
import { deletePost, getPost, getPosts, newPost, updatePost } from '../controllers/postControlles.js';
const router = express.Router();

router.get('/', getPosts);

router.get('/:id', getPost);

router.post('/', newPost);

router.put('/:id', updatePost);

router.delete('/:id', deletePost);

export default router;
