import React from 'react';
import { motion } from 'framer-motion';
import { User, Calendar, Mail, CheckCircle, Clock } from 'lucide-react';
import { format } from 'date-fns';

const BuildingCard = ({ building, onSelect }) => {
  const formatDate = (dateString) => {
    if (!dateString) return 'Not set';
    try {
      const date = new Date(dateString);
      return format(date, 'dd/MM/yyyy');
    } catch (error) {
      return dateString;
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Completed':
        return 'badge badge-green';
      case 'In Progress':
        return 'badge badge-blue';
      case 'Planning':
        return 'badge badge-yellow';
      default:
        return 'badge';
    }
  };

  return (
    <motion.div 
      className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer"
      whileHover={{ y: -5, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)' }}
      onClick={() => onSelect(building)}
    >
      <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-xl font-bold text-gray-900">{building.id}</h3>
            <p className="text-gray-700">{building.name}</p>
          </div>
          <span className={getStatusBadge(building.status)}>
            {building.status}
          </span>
        </div>
      </div>
      
      <div className="p-4">
        <p className="text-gray-600 mb-4 text-sm">{building.description}</p>
        
        <div className="space-y-2">
          <div className="flex items-center text-gray-700">
            <User size={16} className="mr-2 text-blue-500" />
            <span className="text-sm font-medium">PM:</span>
            <span className="text-sm ml-1">{building.project_manager}</span>
          </div>
          
          <div className="flex items-center text-gray-700">
            <User size={16} className="mr-2 text-green-500" />
            <span className="text-sm font-medium">Contact:</span>
            <span className="text-sm ml-1">{building.contact_engineer}</span>
          </div>
          
          <div className="flex items-center text-gray-700">
            <Calendar size={16} className="mr-2 text-purple-500" />
            <span className="text-sm font-medium">Start:</span>
            <span className="text-sm ml-1">{formatDate(building.start_date)}</span>
          </div>
          
          <div className="flex items-center text-gray-700">
            <Clock size={16} className="mr-2 text-orange-500" />
            <span className="text-sm font-medium">Est. Completion:</span>
            <span className="text-sm ml-1">{formatDate(building.estimated_completion)}</span>
          </div>
          
          <div className="flex items-center text-gray-700">
            <Mail size={16} className="mr-2 text-red-500" />
            <span className="text-sm font-medium">Engineers:</span>
            <span className="text-sm ml-1">{building.engineer_emails ? building.engineer_emails.length : 0}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default BuildingCard;