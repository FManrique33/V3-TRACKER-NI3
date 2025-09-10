import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, User, Building, Clock, CheckCircle, AlertCircle, Edit, Trash } from 'lucide-react';
import { format } from 'date-fns';

const TaskCard = ({ task, onEdit, onDelete, onDragStart }) => {
  const getStatusBadge = (status) => {
    switch (status) {
      case 'Completed':
        return 'badge badge-green';
      case 'In Progress':
        return 'badge badge-blue';
      case 'Scheduled':
        return 'badge badge-yellow';
      case 'Cancelled':
        return 'badge badge-red';
      default:
        return 'badge';
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Not scheduled';
    try {
      const date = new Date(dateString);
      return format(date, 'dd/MM/yyyy');
    } catch (error) {
      return dateString;
    }
  };

  const handleDragStart = (e) => {
    e.dataTransfer.setData('application/json', JSON.stringify(task));
    e.dataTransfer.effectAllowed = 'move';
    
    // Create a ghost image that's smaller than the original card
    const ghostElement = e.currentTarget.cloneNode(true);
    ghostElement.style.width = '200px';
    ghostElement.style.height = 'auto';
    ghostElement.style.opacity = '0.8';
    ghostElement.style.position = 'absolute';
    ghostElement.style.top = '-1000px';
    document.body.appendChild(ghostElement);
    
    e.dataTransfer.setDragImage(ghostElement, 100, 30);
    
    // Call the parent's onDragStart if provided
    if (onDragStart) {
      onDragStart(task);
    }
    
    // Clean up the ghost element after a short delay
    setTimeout(() => {
      document.body.removeChild(ghostElement);
    }, 100);
  };

  return (
    <motion.div 
      className="task-card relative group cursor-grab"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -5 }}
      draggable="true"
      onDragStart={handleDragStart}
    >
      <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <button 
          onClick={(e) => { e.stopPropagation(); onEdit(task); }} 
          className="p-1 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200 transition-colors"
          title="Edit Task"
        >
          <Edit size={16} />
        </button>
        <button 
          onClick={(e) => { e.stopPropagation(); onDelete(task.id); }} 
          className="p-1 bg-red-100 text-red-600 rounded-full hover:bg-red-200 transition-colors"
          title="Delete Task"
        >
          <Trash size={16} />
        </button>
      </div>

      <div className="flex justify-between items-start mb-2">
        <span className={getStatusBadge(task.status)}>
          {task.status}
        </span>
        {!task.is_scheduled && (
          <span className="badge badge-red">Unscheduled</span>
        )}
      </div>
      
      <h3 className="font-semibold text-lg mb-2 truncate">{task.description}</h3>
      
      <div className="space-y-2 text-sm">
        <div className="flex items-center text-gray-700">
          <Building size={16} className="mr-2 text-blue-500" />
          <span>{task.building}</span>
        </div>
        
        <div className="flex items-center text-gray-700">
          <Calendar size={16} className="mr-2 text-green-500" />
          <span>{formatDate(task.scheduled_date)}</span>
        </div>
        
        {task.task_type && (
          <div className="flex items-center text-gray-700">
            <CheckCircle size={16} className="mr-2 text-purple-500" />
            <span>{task.task_type}</span>
            {task.pour_id && <span className="ml-1 text-gray-500">({task.pour_id})</span>}
          </div>
        )}
        
        {task.responsible_engineer && (
          <div className="flex items-center text-gray-700">
            <User size={16} className="mr-2 text-orange-500" />
            <span>{task.responsible_engineer}</span>
            {task.team_assignment && <span className="ml-1 text-gray-500">({task.team_assignment})</span>}
          </div>
        )}
        
        <div className="flex items-center text-gray-700">
          <Clock size={16} className="mr-2 text-gray-500" />
          <span>Created: {formatDate(task.created_at)}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default TaskCard;