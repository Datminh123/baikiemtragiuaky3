import express from 'express';
import * as postController from '../controllers/postController.js';
import { authenticate } from '../middlewares/authMiddleware.js';

const router = express.Router();
router.post('/', authenticate, postController.createPost);
router.put('/:id', authenticate, postController.updatePost);
export default router;