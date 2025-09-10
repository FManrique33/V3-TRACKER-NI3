import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle, AlertCircle, X } from 'lucide-react';
import { supabase } from '../utils/supabaseClient';

const TaskForm = ({ onAddTask, onUpdateTask, editingTask, onCancelEdit, userRole, isModal = false, buildings, engineers }) => {
  const initialFormState = {
    building: '',
    description: '',
    task_type: '',
    pour_id: '',
    responsible_engineer: '',
    team_assignment: '',
    scheduled_date: '',
    status: 'Scheduled',
    is_scheduled: true
  };

  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);

  const taskTypes = ["Pre Pour", "Post Pour", "Control Points", "Other"];
  const statusOptions = ["Scheduled", "In Progress", "Completed", "Cancelled"];
  const teamAssignments = ["Team 1", "Team 2", "Team 3", "Team 4", "Team 5", "External"];

  useEffect(() => {
    if (editingTask) {
      setFormData({
        ...editingTask,
        // Ensure date is in YYYY-MM-DD format for input type="date"
        scheduled_date: editingTask.scheduled_date ? new Date(editingTask.scheduled_date).toISOString().split('T')[0] : ''
      });
    } else {
      setFormData(initialFormState);
    }
  }, [editingTask]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when field is filled
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
    
    // If task type changes, handle pour_id field
    if (name === 'task_type') {
      if (value !== 'Pre Pour' && value !== 'Post Pour') {
        setFormData(prev => ({ ...prev, pour_id: '' }));
      }
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    // Required fields validation
    if (!formData.building) newErrors.building = 'Building is required';
    if (!formData.description) newErrors.description = 'Description is required';
    if (!formData.task_type) newErrors.task_type = 'Task Type is required';
    
    // Pour ID validation for specific task types
    if ((formData.task_type === 'Pre Pour' || formData.task_type === 'Post Pour') && !formData.pour_id) {
      newErrors.pour_id = 'Pour ID is required for this task type';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      const taskData = {
        ...formData,
        scheduled_date: formData.scheduled_date || null, // Ensure null if empty
        created_at: formData.created_at || new Date().toISOString().split('T')[0]
      };

      if (editingTask) {
        const { data, error } = await supabase
          .from('tasks')
          .update(taskData)
          .eq('id', editingTask.id);

        if (error) {
          console.error('Error updating task:', error);
          alert('Failed to update task.');
        } else {
          onUpdateTask(data[0]);
          setShowSuccess(true);
          setTimeout(() => setShowSuccess(false), 3000);
          onCancelEdit();
        }
      } else {
        const newTaskId = `T${Math.floor(Math.random() * 100000).toString().padStart(5, '0')}`;
        const { data, error } = await supabase
          .from('tasks')
          .insert([{ ...taskData, id: newTaskId }]);

        if (error) {
          console.error('Error adding task:', error);
          alert('Failed to add task.');
        } else {
          onAddTask(data[0]);
          setShowSuccess(true);
          setFormData(initialFormState);
          setTimeout(() => setShowSuccess(false), 3000);
        }
      }
    }
  };

  const handleUnscheduledTask = () => {
    setFormData(prev => ({
      ...prev,
      is_scheduled: false,
      status: 'In Progress',
      scheduled_date: '' // Clear scheduled date for unscheduled tasks
    }));
  };

  return (
    <motion.div 
      className={`${isModal ? '' : 'bg-white rounded-lg shadow-md'} p-6 mb-6`}
      initial={{ opacity: 0, y: isModal ? 0 : 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">{editingTask ? 'Edit Task' : 'Create New Task'}</h2>
        <div className="flex gap-2">
          {userRole === "engineer" && !editingTask && (
            <button 
              type="button"
              onClick={handleUnscheduledTask}
              className={`px-4 py-2 rounded-md ${!formData.is_scheduled ? 'bg-yellow-500 text-white' : 'bg-gray-200 text-gray-700'}`}
            >
              {!formData.is_scheduled ? 'Unscheduled Task' : 'Create Unscheduled Task'}
            </button>
          )}
          {editingTask && (
            <button 
              type="button"
              onClick={onCancelEdit}
              className="px-4 py-2 rounded-md bg-gray-200 text-gray-700 hover:bg-gray-300 flex items-center gap-1"
            >
              <X size={16} /> Cancel
            </button>
          )}
        </div>
      </div>
      
      {showSuccess && (
        <motion.div 
          className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4 flex items-center"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
        >
          <CheckCircle className="mr-2" size={20} />
          Task {editingTask ? 'updated' : 'created'} successfully!
        </motion.div>
      )}
      
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          {/* Building Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Building *
            </label>
            <select
              name="building"
              value={formData.building}
              onChange={handleChange}
              className={`w-full ${errors.building ? 'border-red-500' : ''}`}
            >
              <option value="">Select Building</option>
              {buildings.map(building => (
                <option key={building.id} value={building.id}>
                  {building.id} - {building.name}
                </option>
              ))}
            </select>
            {errors.building && (
              <p className="text-red-500 text-sm mt-1 flex items-center">
                <AlertCircle size={14} className="mr-1" />
                {errors.building}
              </p>
            )}
          </div>
          
          {/* Task Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Task Type *
            </label>
            <select
              name="task_type"
              value={formData.task_type}
              onChange={handleChange}
              className={`w-full ${errors.task_type ? 'border-red-500' : ''}`}
            >
              <option value="">Select Task Type</option>
              {taskTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
            {errors.task_type && (
              <p className="text-red-500 text-sm mt-1 flex items-center">
                <AlertCircle size={14} className="mr-1" />
                {errors.task_type}
              </p>
            )}
          </div>
          
          {/* Pour ID - Conditional */}
          {(formData.task_type === 'Pre Pour' || formData.task_type === 'Post Pour') && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Pour ID *
              </label>
              <input
                type="text"
                name="pour_id"
                value={formData.pour_id}
                onChange={handleChange}
                placeholder="e.g., P001"
                className={`w-full ${errors.pour_id ? 'border-red-500' : ''}`}
              />
              {errors.pour_id && (
                <p className="text-red-500 text-sm mt-1 flex items-center">
                  <AlertCircle size={14} className="mr-1" />
                  {errors.pour_id}
                </p>
              )}
            </div>
          )}
          
          {/* Responsible Engineer */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Responsible Engineer
            </label>
            <select
              name="responsible_engineer"
              value={formData.responsible_engineer}
              onChange={handleChange}
            >
              <option value="">Select Engineer</option>
              {engineers.map(engineer => (
                <option key={engineer.id} value={engineer.name}>
                  {engineer.name} - {engineer.role}
                </option>
              ))}
            </select>
          </div>
          
          {/* Team Assignment */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Team Assignment
            </label>
            <select
              name="team_assignment"
              value={formData.team_assignment}
              onChange={handleChange}
            >
              <option value="">Select Team</option>
              {teamAssignments.map(team => (
                <option key={team} value={team}>
                  {team}
                </option>
              ))}
            </select>
          </div>
          
          {/* Scheduled Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Scheduled Date
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Calendar size={16} className="text-gray-500" />
              </div>
              <input
                type="date"
                name="scheduled_date"
                value={formData.scheduled_date}
                onChange={handleChange}
                className="pl-10 w-full"
                disabled={!formData.is_scheduled} // Disable if unscheduled
              />
            </div>
          </div>
          
          {/* Status */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Status
            </label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              {statusOptions.map(status => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </div>
        </div>
        
        {/* Description */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Description *
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="3"
            placeholder="Detailed description of the task"
            className={`w-full ${errors.description ? 'border-red-500' : ''}`}
          ></textarea>
          {errors.description && (
            <p className="text-red-500 text-sm mt-1 flex items-center">
              <AlertCircle size={14} className="mr-1" />
              {errors.description}
            </p>
          )}
        </div>
        
        <div className="flex justify-end">
          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-md"
          >
            {editingTask ? 'Update Task' : 'Create Task'}
          </button>
        </div>
      </form>
    </motion.div>
  );
};

export default TaskForm;