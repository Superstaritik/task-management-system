import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const TaskDetail = ({ task }) => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const isOverdue = () => {
    return new Date(task.dueDate) < new Date() && task.status !== 'completed';
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white shadow rounded-lg">
        <div className="p-6 border-b">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-2xl font-bold">{task.title}</h1>
              <div className="flex items-center space-x-3 mt-2">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  task.priority === 'High' ? 'bg-red-100 text-red-800' :
                  task.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-green-100 text-green-800'
                }`}>
                  {task.priority} Priority
                </span>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  task.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {task.status.charAt(0).toUpperCase() + task.status.slice(1)}
                </span>
                {isOverdue() && (
                  <span className="px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-800">
                    Overdue
                  </span>
                )}
              </div>
            </div>
            <div className="flex space-x-2">
              <Link
                to={`/tasks/edit/${task._id}`}
                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
              >
                Edit Task
              </Link>
              <button
                onClick={() => navigate(-1)}
                className="bg-gray-100 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-200"
              >
                Back
              </button>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Description</h3>
            <p className="text-gray-700 whitespace-pre-wrap">
              {task.description || 'No description provided.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Due Date</h3>
              <p className="text-gray-700">{formatDate(task.dueDate)}</p>
              {isOverdue() && (
                <p className="text-red-600 text-sm mt-1">
                  This task is overdue!
                </p>
              )}
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Assigned To</h3>
              <p className="text-gray-700">{task.assignedTo.username}</p>
              <p className="text-gray-500 text-sm">{task.assignedTo.email}</p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Created By</h3>
              <p className="text-gray-700">{task.createdBy.username}</p>
              <p className="text-gray-500 text-sm">{task.createdBy.email}</p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Created Date</h3>
              <p className="text-gray-700">{formatDate(task.createdAt)}</p>
            </div>
          </div>

          {task.updatedAt !== task.createdAt && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Last Updated</h3>
              <p className="text-gray-700">{formatDate(task.updatedAt)}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskDetail;