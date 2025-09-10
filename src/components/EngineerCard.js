import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Award, Briefcase, Users } from 'lucide-react';

const EngineerCard = ({ engineer, onSelect }) => {
  return (
    <motion.div 
      className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer"
      whileHover={{ y: -5, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)' }}
      onClick={() => onSelect(engineer)}
    >
      <div className="relative h-48 bg-blue-100">
        {engineer.photo ? (
          <img 
            src={engineer.photo} 
            alt={engineer.name} 
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-400 to-purple-500">
            <span className="text-4xl font-bold text-white">
              {engineer.name.split(' ').map(n => n[0]).join('')}
            </span>
          </div>
        )}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
          <h3 className="text-white font-bold text-lg">{engineer.name}</h3>
          <p className="text-white/90 text-sm">{engineer.role}</p>
        </div>
      </div>
      
      <div className="p-4">
        <div className="space-y-2">
          <div className="flex items-center text-gray-700">
            <Mail size={16} className="mr-2 text-blue-500" />
            <span className="text-sm truncate">{engineer.email}</span>
          </div>
          
          <div className="flex items-center text-gray-700">
            <Phone size={16} className="mr-2 text-green-500" />
            <span className="text-sm">{engineer.phone}</span>
          </div>
          
          <div className="flex items-center text-gray-700">
            <Users size={16} className="mr-2 text-purple-500" />
            <span className="text-sm">{engineer.team}</span>
          </div>
          
          <div className="flex items-center text-gray-700">
            <Briefcase size={16} className="mr-2 text-orange-500" />
            <span className="text-sm">{engineer.specialization}</span>
          </div>
          
          <div className="flex flex-wrap gap-1 mt-2">
            {engineer.certifications.map((cert, index) => (
              <span 
                key={index} 
                className="inline-flex items-center px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
              >
                <Award size={12} className="mr-1" />
                {cert}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default EngineerCard;