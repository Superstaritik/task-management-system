import mongoose from 'mongoose';

const TaskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
        maxlength: 100
    },
    description: {
        type: String,
        trim: true,
        maxlength: 1000
    },
    dueDate: {
        type: Date,
        required: true
    },
    priority: {
        type: String,
        enum: ['Low', 'Medium', 'High'],
        default: 'Medium'
    },
    status: {
        type: String,
        // Expanded status to match common CRUD logic found in tasks.js
        enum: ['pending', 'in-progress', 'completed'], 
        default: 'pending'
    },
    assignedTo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
}, {
    timestamps: true
});

TaskSchema.index({ assignedTo: 1, dueDate: 1 });
TaskSchema.index({ priority: 1, status: 1 });

const Task = mongoose.model('Task', TaskSchema);

// 🔑 FINAL FIX: Export the model as the DEFAULT export
export default Task;