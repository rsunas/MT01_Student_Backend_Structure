import express from 'express';
import { getUser, getUserById, createUser, updateUser, deleteUser } from "../controllers/userController.js"
import { validateUser } from "../validators/userValidator.js";

const router = express.Router();

// Get all users
router.get('/', getUser);
// Get user by ID
router.get('/:id', getUserById);
// Create user
router.post('/', validateUser, createUser);
// Update user by ID
router.put('/:id', updateUser);
// Delete user by ID
router.delete('/:id', deleteUser);

export default router;