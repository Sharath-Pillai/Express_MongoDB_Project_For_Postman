import express from 'express';
const router = express.Router();
import User from '../models/User.js';
import auth from '../middleware/auth.js';
import upload from '../middleware/upload.js';
import fs from 'fs';
import path from 'path';

// Apply auth middleware to all user routes
router.use(auth);

// POST /users - Create a user with name, email, username and photo
router.post('/', upload.single('photo'), async (req, res) => {
  try {
    const { name, email, username } = req.body;
    const photo = req.file ? req.file.path : null;

    if (!name || !email || !username) {
      // Clean up uploaded file if validation fails
      if (req.file) fs.unlinkSync(req.file.path);
      return res.status(400).json({ message: 'Name, email, and username are required' });
    }

    const existingUser = await User.findOne({ $or: [{ email }, { username }] });
    if (existingUser) {
      if (req.file) fs.unlinkSync(req.file.path);
      return res.status(400).json({ message: 'User with this email or username already exists' });
    }

    const newUser = new User({
      name,
      email,
      username,
      photo
    });

    await newUser.save();
    res.status(201).json(newUser);
  } catch (error) {
    console.error(error);
    if (req.file) fs.unlinkSync(req.file.path);
    res.status(500).json({ message: 'Server Error' });
  }
});

// GET /users - Get all users list
router.get('/', async (req, res) => {
  try {
    const users = await User.find().select('-__v');
    res.json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
});

// GET /users/:id - Get a specific user
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-__v');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    console.error(error);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'User not found' });
    }
    res.status(500).json({ message: 'Server Error' });
  }
});

// PUT /users/:id - Update a specific user
router.put('/:id', upload.single('photo'), async (req, res) => {
  try {
    const { name, email, username } = req.body;
    let user = await User.findById(req.params.id);

    if (!user) {
      if (req.file) fs.unlinkSync(req.file.path);
      return res.status(404).json({ message: 'User not found' });
    }

    const updateData = {};
    if (name) updateData.name = name;
    if (email) updateData.email = email;
    if (username) updateData.username = username;
    
    if (req.file) {
      // Delete old photo
      if (user.photo && fs.existsSync(user.photo)) {
        fs.unlinkSync(user.photo);
      }
      updateData.photo = req.file.path;
    }

    user = await User.findByIdAndUpdate(
      req.params.id,
      { $set: updateData },
      { new: true, runValidators: true }
    );

    res.json(user);
  } catch (error) {
    console.error(error);
    if (req.file) fs.unlinkSync(req.file.path);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'User not found' });
    }
    res.status(500).json({ message: 'Server Error' });
  }
});

// DELETE /users/:id - Delete a specific user
router.delete('/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Delete associated photo
    if (user.photo && fs.existsSync(user.photo)) {
      fs.unlinkSync(user.photo);
    }

    await User.findByIdAndDelete(req.params.id);
    
    res.json({ message: 'User removed successfully' });
  } catch (error) {
    console.error(error);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'User not found' });
    }
    res.status(500).json({ message: 'Server Error' });
  }
});

export default router;
