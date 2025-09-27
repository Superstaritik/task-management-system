import React from 'react';
import { Link } from 'react-router-dom';

const TaskItem = ({ task, onStatusUpdate, onDelete }) => {
  const getPriorityClass = (priority) => {
    switch (priority) {
      case 'High': return 'priority-high';
      case 'Medium': return 'priority-medium';
      case 'Low': return 'priority-low';
      default: return '';
    }
  };

  const getStatusClass = (status) => {
    return status === 'completed' ? 'status-completed' : '';
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  const isOverdue = () => {
    return new Date(task.dueDate) < new Date() && task.status !== 'completed';
  };

  return (
    <div className={`bg-white shadow rounded-lg p-4 ${getPriorityClass(task.priority)}`}>
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <div className="flex items-center space-x-3">
            <h3 className={`text-lg font-semibold ${getStatusClass(task.status)}`}>
              {task.title}
            </h3>
            <span className={`px-2 py-1 text-xs rounded-full ${
              task.priority === 'High' ? 'bg-red-100 text-red-800' :
              task.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
              'bg-green-100 text-green-800'
            }`}>
              {task.priority}
            </span>
            <span className={`px-2 py-1 text-xs rounded-full ${
              task.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
            }`}>
              {task.status}
            </span>
            {isOverdue() && (
              <span className="px-2 py-1 text-xs rounded-full bg-red-100 text-red-800">
                Overdue
              </span>
            )}
          </div>
          
          <p className={`text-gray-600 mt-1 ${getStatusClass(task.status)}`}>
            {task.description}
          </p>
          
          <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
            <span>Due: {formatDate(task.dueDate)}</span>
            <span>Assigned to: {task.assignedTo.username}</span>
          </div>
        </div>

        <div className="flex space-x-2 ml-4">
          <button
            onClick={() => onStatusUpdate(
              task._id, 
              task.status === 'completed' ? 'pending' : 'completed'
            )}
            className={`px-3 py-1 text-sm rounded ${
              task.status === 'completed' 
                ? 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200' 
                : 'bg-green-100 text-green-800 hover:bg-green-200'
            }`}
          >
            {task.status === 'completed' ? 'Mark Pending' : 'Mark Complete'}
          </button>
          
          <Link
            to={`/tasks/${task._id}`}
            className="px-3 py-1 text-sm bg-blue-100 text-blue-800 rounded hover:bg-blue-200"
          >
            View
          </Link>
          
          <Link
            to={`/tasks/edit/${task._id}`}
            className="px-3 py-1 text-sm bg-gray-100 text-gray-800 rounded hover:bg-gray-200"
          >
            Edit
          </Link>
          
          <button
            onClick={() => onDelete(task._id)}
            className="px-3 py-1 text-sm bg-red-100 text-red-800 rounded hover:bg-red-200"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;