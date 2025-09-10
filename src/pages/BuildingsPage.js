import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import BuildingCard from '../components/BuildingCard';
import { X, User, Calendar, Mail, Clock, MapPin, Search, Copy, CheckCircle, Building } from 'lucide-react';
import { format } from 'date-fns';
import { supabase } from '../utils/supabaseClient';

const BuildingsPage = ({ userRole }) => {
  const [buildings, setBuildings] = useState([]);
  const [engineers, setEngineers] = useState([]);
  const [selectedBuilding, setSelectedBuilding] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(null);
  const [editingCell, setEditingCell] = useState(null); // { id: buildingId, field: 'fieldName' }
  
  useEffect(() => {
    const fetchAllData = async () => {
      const { data: buildingsData, error: buildingsError } = await supabase.from('buildings').select('*');
      const { data: engineersData, error: engineersError } = await supabase.from('engineers').select('*');

      if (buildingsError) console.error('Error fetching buildings:', buildingsError);
      else setBuildings(buildingsData);

      if (engineersError) console.error('Error fetching engineers:', engineersError);
      else setEngineers(engineersData);
    };

    // Initial fetch
    fetchAllData();

    // Set up auto-refresh every 500ms
    const intervalId = setInterval(fetchAllData, 500);

    // Clean up interval on component unmount
    return () => clearInterval(intervalId);
  }, []);

  const handleCellClick = (id, field) => {
    setEditingCell({ id, field });
  };

  const handleInputChange = (e, id, field) => {
    const newValue = e.target.value;
    setBuildings(prevBuildings =>
      prevBuildings.map(building =>
        building.id === id ? { ...building, [field]: newValue } : building
      )
    );
  };

  const handleInputBlur = async (id, field, value) => {
    setEditingCell(null);
    const updateData = { [field]: value };

    const { error } = await supabase
      .from('buildings')
      .update(updateData)
      .eq('id', id);

    if (error) {
      console.error('Error updating building:', error);
      alert('Failed to update building.');
      // Optionally, revert the change in UI if update fails
      fetchData(); 
    }
  };

  const handleSelectBuilding = (building) => {
    setSelectedBuilding(building);
  };
  
  const handleCloseDetails = () => {
    setSelectedBuilding(null);
    setCopiedEmail(null);
  };
  
  const handleCopyEmail = (email) => {
    navigator.clipboard.writeText(email);
    setCopiedEmail(email);
    setTimeout(() => setCopiedEmail(null), 2000);
  };
  
  const getBuildingEngineers = (buildingId) => {
    return engineers.filter(engineer => 
      engineer.projects && engineer.projects.includes(buildingId)
    );
  };
  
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
  
  const filteredBuildings = buildings.filter(building => {
    const matchesSearch = searchTerm === '' || 
      building.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      building.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      building.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = filterStatus === '' || building.status === filterStatus;
    
    return matchesSearch && matchesStatus;
  });
  
  // Get unique statuses for filter
  const statuses = [...new Set(buildings.map(building => building.status))];
  
  return (
    <div className="container py-6">
      <motion.div 
        className="bg-white rounded-lg shadow-md p-6 mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <h2 className="text-xl font-bold">Buildings</h2>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search size={16} className="text-gray-500" />
              </div>
              <input
                type="text"
                placeholder="Search buildings..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full sm:w-64"
              />
            </div>
            
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full sm:w-48"
            >
              <option value="">All Statuses</option>
              {statuses.map(status => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBuildings.map(building => (
            <BuildingCard 
              key={building.id} 
              building={building} 
              onSelect={handleSelectBuilding}
            />
          ))}
        </div>
        
        {filteredBuildings.length === 0 && (
          <div className="text-center py-12">
            <MapPin size={48} className="mx-auto text-gray-400 mb-4" />
            <h3 className="text-xl font-medium text-gray-700 mb-2">No buildings found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria.</p>
          </div>
        )}
      </motion.div>

      {/* Table of Buildings */}
      <motion.div
        className="bg-white rounded-lg shadow-md p-6 mt-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
      >
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Building size={24} className="text-blue-500" />
          Building Directory
        </h2>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white">
            <thead>
              <tr>
                <th>Building</th>
                <th>Name</th>
                <th>Location</th>
                <th>Project Manager</th>
                <th>Contact Engineer</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {buildings.map(building => (
                <tr key={building.id}>
                  <td className="font-semibold">{building.id}</td>
                  <td 
                    onClick={() => handleCellClick(building.id, 'name')}
                    className="cursor-pointer hover:bg-gray-50"
                  >
                    {editingCell?.id === building.id && editingCell?.field === 'name' ? (
                      <input
                        type="text"
                        value={building.name}
                        onChange={(e) => handleInputChange(e, building.id, 'name')}
                        onBlur={(e) => handleInputBlur(building.id, 'name', e.target.value)}
                        autoFocus
                        className="w-full p-1 border rounded"
                      />
                    ) : (
                      building.name
                    )}
                  </td>
                  <td 
                    onClick={() => handleCellClick(building.id, 'location')}
                    className="cursor-pointer hover:bg-gray-50"
                  >
                    {editingCell?.id === building.id && editingCell?.field === 'location' ? (
                      <input
                        type="text"
                        value={building.location}
                        onChange={(e) => handleInputChange(e, building.id, 'location')}
                        onBlur={(e) => handleInputBlur(building.id, 'location', e.target.value)}
                        className="w-full p-1 border rounded"
                      />
                    ) : (
                      building.location
                    )}
                  </td>
                  <td 
                    onClick={() => handleCellClick(building.id, 'project_manager')}
                    className="cursor-pointer hover:bg-gray-50"
                  >
                    {editingCell?.id === building.id && editingCell?.field === 'project_manager' ? (
                      <input
                        type="text"
                        value={building.project_manager}
                        onChange={(e) => handleInputChange(e, building.id, 'project_manager')}
                        onBlur={(e) => handleInputBlur(building.id, 'project_manager', e.target.value)}
                        className="w-full p-1 border rounded"
                      />
                    ) : (
                      building.project_manager
                    )}
                  </td>
                  <td 
                    onClick={() => handleCellClick(building.id, 'contact_engineer')}
                    className="cursor-pointer hover:bg-gray-50"
                  >
                    {editingCell?.id === building.id && editingCell?.field === 'contact_engineer' ? (
                      <input
                        type="text"
                        value={building.contact_engineer}
                        onChange={(e) => handleInputChange(e, building.id, 'contact_engineer')}
                        onBlur={(e) => handleInputBlur(building.id, 'contact_engineer', e.target.value)}
                        className="w-full p-1 border rounded"
                      />
                    ) : (
                      building.contact_engineer
                    )}
                  </td>
                  <td 
                    onClick={() => handleCellClick(building.id, 'status')}
                    className="cursor-pointer hover:bg-gray-50"
                  >
                    {editingCell?.id === building.id && editingCell?.field === 'status' ? (
                      <select
                        value={building.status}
                        onChange={(e) => handleInputChange(e, building.id, 'status')}
                        onBlur={(e) => handleInputBlur(building.id, 'status', e.target.value)}
                        autoFocus
                        className="w-full p-1 border rounded"
                      >
                        <option value="Planning">Planning</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                      </select>
                    ) : (
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        building.status === 'Completed' ? 'bg-green-100 text-green-800' :
                        building.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {building.status}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
      
      <AnimatePresence>
        {selectedBuilding && (
          <motion.div 
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseDetails}
          >
            <motion.div 
              className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              initial={{ scale: 0.9, opacity: 1 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={e => e.stopPropagation()}
            >
              <div className="relative">
                <div className="h-48 bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center">
                  <h1 className="text-4xl font-bold text-white">{selectedBuilding.id}</h1>
                  <button 
                    onClick={handleCloseDetails}
                    className="absolute top-4 right-4 bg-white/20 hover:bg-white/40 rounded-full p-2 text-white"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>
              
              <div className="p-8">
                <div className="flex flex-col md:flex-row justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">{selectedBuilding.name}</h2>
                    <p className="text-gray-600">{selectedBuilding.location}</p>
                  </div>
                  
                  <div className="mt-4 md:mt-0">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm ${
                      selectedBuilding.status === 'Completed' ? 'bg-green-100 text-green-800' :
                      selectedBuilding.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {selectedBuilding.status}
                    </span>
                  </div>
                </div>
                
                <p className="mt-4 text-gray-700">{selectedBuilding.description}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                  <div>
                    <h3 className="text-lg font-semibold mb-4 border-b pb-2">Building Information</h3>
                    
                    <div className="space-y-4">
                      <div className="flex items-center">
                        <User size={20} className="text-blue-500 mr-3" />
                        <div>
                          <p className="text-sm text-gray-500">Project Manager</p>
                          <p className="font-medium">{selectedBuilding.project_manager}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center">
                        <User size={20} className="text-green-500 mr-3" />
                        <div>
                          <p className="text-sm text-gray-500">Contact Engineer</p>
                          <p className="font-medium">{selectedBuilding.contact_engineer}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center">
                        <Calendar size={20} className="text-purple-500 mr-3" />
                        <div>
                          <p className="text-sm text-gray-500">Start Date</p>
                          <p className="font-medium">{formatDate(selectedBuilding.start_date)}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center">
                        <Clock size={20} className="text-orange-500 mr-3" />
                        <div>
                          <p className="text-sm text-gray-500">Estimated Completion</p>
                          <p className="font-medium">{formatDate(selectedBuilding.estimated_completion)}</p>
                        </div>
                      </div>
                    </div>
                    
                    {userRole === "admin" && (
                      <div className="mt-6">
                        <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md">
                          Edit Building Details
                        </button>
                      </div>
                    )}
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold mb-4 border-b pb-2">Engineer Contacts</h3>
                    
                    <div className="space-y-3 max-h-80 overflow-y-auto pr-2">
                      {selectedBuilding.engineer_emails && selectedBuilding.engineer_emails.map((email, index) => {
                        const engineer = engineers.find(e => e.email === email);
                        return (
                          <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div className="flex items-center">
                              <Mail size={18} className="text-blue-500 mr-3" />
                              <div>
                                <p className="font-medium">{engineer ? engineer.name : email}</p>
                                <p className="text-sm text-gray-600">{email}</p>
                              </div>
                            </div>
                            <button 
                              onClick={() => handleCopyEmail(email)}
                              className="p-2 hover:bg-gray-200 rounded-full transition-colors"
                              title="Copy email to clipboard"
                            >
                              {copiedEmail === email ? (
                                <CheckCircle size={18} className="text-green-500" />
                              ) : (
                                <Copy size={18} className="text-gray-500" />
                              )}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                    
                    <div className="mt-4">
                      <button 
                        onClick={() => {
                          const allEmails = selectedBuilding.engineer_emails.join('; ');
                          navigator.clipboard.writeText(allEmails);
                          alert('All emails copied to clipboard!');
                        }}
                        className="flex items-center gap-2 text-blue-500 hover:text-blue-700"
                      >
                        <Copy size={16} />
                        <span>Copy all emails for Outlook</span>
                      </button>
                    </div>
                  </div>
                </div>
                
                <div className="mt-8">
                  <h3 className="text-lg font-semibold mb-4 border-b pb-2">Assigned Engineers</h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {getBuildingEngineers(selectedBuilding.id).map(engineer => (
                      <div key={engineer.id} className="bg-gray-50 p-4 rounded-lg">
                        <div className="flex items-center gap-3">
                          {engineer.photo ? (
                            <img 
                              src={engineer.photo} 
                              alt={engineer.name} 
                              className="w-10 h-10 rounded-full object-cover"
                            />
                          ) : (
                            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">
                              {engineer.name.charAt(0)}
                            </div>
                          )}
                          <div>
                            <p className="font-medium">{engineer.name}</p>
                            <p className="text-sm text-gray-600">{engineer.role}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default BuildingsPage;