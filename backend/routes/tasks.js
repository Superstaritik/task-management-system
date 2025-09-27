import express from 'express';
import { body, validationResult } from 'express-validator';
import Task from '../models/Task.js'; // Ensure .js extension
import { auth } from '../middleware/auth.js'; // Ensure .js extension and named import

const router = express.Router();

// Get all tasks for user (with pagination, filters, and sorting)
router.get('/', auth, async (req, res) => {
    try {
        // Pagination setup
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        // Base query: Only tasks assigned to the current user
        let query = { assignedTo: req.user._id };

        // Add filters if provided
        if (req.query.status) {
            query.status = req.query.status;
        }
        if (req.query.priority) {
            query.priority = req.query.priority;
        }

        // Fetch tasks, populate user data, sort, skip, and limit
        const tasks = await Task.find(query)
            .populate('assignedTo', 'username email')
            .populate('createdBy', 'username email')
            .sort({ dueDate: 1, priority: -1 }) // Sort by dueDate (Asc) then Priority (Desc)
            .skip(skip)
            .limit(limit);

        const total = await Task.countDocuments(query);

        res.json({
            tasks,
            currentPage: page,
            totalPages: Math.ceil(total / limit),
            totalTasks: total
        });
    } catch (error) {
        console.error(error); // Log error for debugging
        res.status(500).json({ message: 'Server error' });
    }
});

// Get task by ID
router.get('/:id', auth, async (req, res) => {
    try {
        const task = await Task.findById(req.params.id)
            .populate('assignedTo', 'username email')
            .populate('createdBy', 'username email');

        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        // Authorization check: Only assigned user or admin can view
        if (task.assignedTo._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Access denied' });
        }

        res.json(task);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Create new task
router.post('/', [
    auth,
    body('title').notEmpty().trim().escape(),
    body('dueDate').isISO8601()
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { title, description, dueDate, priority, assignedTo } = req.body;

        // Assignment logic: Admin can assign to others; regular users assign to self.
        const assignTo = req.user.role === 'admin' && assignedTo ? assignedTo : req.user._id;

        const task = new Task({
            title,
            description,
            dueDate,
            priority: priority || 'Medium',
            assignedTo: assignTo,
            createdBy: req.user._id
        });

        await task.save();
        // Populate fields before sending response
        await task.populate('assignedTo', 'username email');
        await task.populate('createdBy', 'username email');

        res.status(201).json(task);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Update task
router.put('/:id', [
    auth,
    body('title').optional().notEmpty().trim().escape(),
    body('dueDate').optional().isISO8601()
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        let task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        // Authorization check: Only assigned user or admin can modify
        if (task.assignedTo.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Access denied' });
        }

        const { title, description, dueDate, priority, status, assignedTo } = req.body;

        // Admin Reassignment Check
        if (assignedTo && req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Only admin can reassign tasks' });
        }

        // Update fields
        task.title = title || task.title;
        task.description = description !== undefined ? description : task.description;
        task.dueDate = dueDate || task.dueDate;
        task.priority = priority || task.priority;
        task.status = status || task.status;
        
        // Reassign only if admin and field is present
        if (assignedTo && req.user.role === 'admin') {
            task.assignedTo = assignedTo;
        }

        await task.save();
        await task.populate('assignedTo', 'username email');
        await task.populate('createdBy', 'username email');

        res.json(task);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Delete task
router.delete('/:id', auth, async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        // Authorization check: Only assigned user or admin can delete
        if (task.assignedTo.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Access denied' });
        }

        await Task.findByIdAndDelete(req.params.id);
        res.json({ message: 'Task deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Update task status (PATCH is good for partial updates)
router.patch('/:id/status', auth, async (req, res) => {
    try {
        const { status } = req.body;
        
        // Input validation for status
        if (!['pending', 'in-progress', 'completed'].includes(status)) {
            return res.status(400).json({ message: 'Invalid status value. Must be pending, in-progress, or completed.' });
        }

        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        // Authorization check: Only assigned user can update status
        if (task.assignedTo.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Access denied: You must be assigned this task to change its status.' });
        }

        task.status = status;
        await task.save();
        await task.populate('assignedTo', 'username email');

        res.json(task);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// 🔑 FINAL FIX: Export the router as the DEFAULT export
export default router;