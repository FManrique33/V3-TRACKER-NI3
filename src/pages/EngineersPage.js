import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import EngineerCard from '../components/EngineerCard';
import { X, Mail, Phone, Award, Briefcase, Users, Building, Search } from 'lucide-react';
import { supabase } from '../utils/supabaseClient';

const EngineersPage = () => {
  const [engineers, setEngineers] = useState([]);
  const [buildings, setBuildings] = useState([]);
  const [selectedEngineer, setSelectedEngineer] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterTeam, setFilterTeam] = useState('');
  const [editingCell, setEditingCell] = useState(null); // { id: engineerId, field: 'fieldName' }
  
  useEffect(() => {
    const fetchAllData = async () => {
      const { data: engineersData, error: engineersError } = await supabase.from('engineers').select('*');
      const { data: buildingsData, error: buildingsError } = await supabase.from('buildings').select('*');

      if (engineersError) console.error('Error fetching engineers:', engineersError);
      else setEngineers(engineersData);

      if (buildingsError) console.error('Error fetching buildings:', buildingsError);
      else setBuildings(buildingsData);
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
    setEngineers(prevEngineers =>
      prevEngineers.map(engineer =>
        engineer.id === id ? { ...engineer, [field]: newValue } : engineer
      )
    );
  };

  const handleInputBlur = async (id, field, value) => {
    setEditingCell(null);
    const updateData = { [field]: value };

    const { error } = await supabase
      .from('engineers')
      .update(updateData)
      .eq('id', id);

    if (error) {
      console.error('Error updating engineer:', error);
      alert('Failed to update engineer.');
      // Optionally, revert the change in UI if update fails
      fetchData(); 
    }
  };

  const handleSelectEngineer = (engineer) => {
    setSelectedEngineer(engineer);
  };
  
  const handleCloseDetails = () => {
    setSelectedEngineer(null);
  };
  
  const getEngineerBuildings = (engineerId) => {
    const engineerProjects = engineers.find(e => e.id === engineerId)?.projects || [];
    return buildings.filter(building => engineerProjects.includes(building.id));
  };
  
  const filteredEngineers = engineers.filter(engineer => {
    const matchesSearch = searchTerm === '' || 
      engineer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      engineer.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      engineer.specialization.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesTeam = filterTeam === '' || engineer.team === filterTeam;
    
    return matchesSearch && matchesTeam;
  });
  
  // Get unique teams for filter
  const teams = [...new Set(engineers.map(engineer => engineer.team))];
  
  return (
    <div className="container py-6">
      <motion.div 
        className="bg-white rounded-lg shadow-md p-6 mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <h2 className="text-xl font-bold">Engineering Team</h2>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search size={16} className="text-gray-500" />
              </div>
              <input
                type="text"
                placeholder="Search engineers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full sm:w-64"
              />
            </div>
            
            <select
              value={filterTeam}
              onChange={(e) => setFilterTeam(e.target.value)}
              className="w-full sm:w-48"
            >
              <option value="">All Teams</option>
              {teams.map(team => (
                <option key={team} value={team}>{team}</option>
              ))}
            </select>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredEngineers.map(engineer => (
            <EngineerCard 
              key={engineer.id} 
              engineer={engineer} 
              onSelect={handleSelectEngineer}
            />
          ))}
        </div>
        
        {filteredEngineers.length === 0 && (
          <div className="text-center py-12">
            <Users size={48} className="mx-auto text-gray-400 mb-4" />
            <h3 className="text-xl font-medium text-gray-700 mb-2">No engineers found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria.</p>
          </div>
        )}
      </motion.div>

      {/* Table of Engineers */}
      <motion.div
        className="bg-white rounded-lg shadow-md p-6 mt-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
      >
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Users size={24} className="text-blue-500" />
          Engineer Directory
        </h2>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white">
            <thead>
              <tr>
                <th>Number</th>
                <th>Name</th>
                <th>Role</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Team</th>
                <th>Specialization</th>
              </tr>
            </thead>
            <tbody>
              {engineers.map(engineer => (
                <tr key={engineer.id}>
                  <td className="font-semibold">{engineer.id}</td>
                  <td 
                    onClick={() => handleCellClick(engineer.id, 'name')}
                    className="cursor-pointer hover:bg-gray-50 font-semibold"
                  >
                    {editingCell?.id === engineer.id && editingCell?.field === 'name' ? (
                      <input
                        type="text"
                        value={engineer.name}
                        onChange={(e) => handleInputChange(e, engineer.id, 'name')}
                        onBlur={(e) => handleInputBlur(engineer.id, 'name', e.target.value)}
                        autoFocus
                        className="w-full p-1 border rounded"
                      />
                    ) : (
                      engineer.name
                    )}
                  </td>
                  <td 
                    onClick={() => handleCellClick(engineer.id, 'role')}
                    className="cursor-pointer hover:bg-gray-50"
                  >
                    {editingCell?.id === engineer.id && editingCell?.field === 'role' ? (
                      <input
                        type="text"
                        value={engineer.role}
                        onChange={(e) => handleInputChange(e, engineer.id, 'role')}
                        onBlur={(e) => handleInputBlur(engineer.id, 'role', e.target.value)}
                        className="w-full p-1 border rounded"
                      />
                    ) : (
                      engineer.role
                    )}
                  </td>
                  <td 
                    onClick={() => handleCellClick(engineer.id, 'email')}
                    className="cursor-pointer hover:bg-gray-50"
                  >
                    {editingCell?.id === engineer.id && editingCell?.field === 'email' ? (
                      <input
                        type="email"
                        value={engineer.email}
                        onChange={(e) => handleInputChange(e, engineer.id, 'email')}
                        onBlur={(e) => handleInputBlur(engineer.id, 'email', e.target.value)}
                        className="w-full p-1 border rounded"
                      />
                    ) : (
                      engineer.email
                    )}
                  </td>
                  <td 
                    onClick={() => handleCellClick(engineer.id, 'phone')}
                    className="cursor-pointer hover:bg-gray-50"
                  >
                    {editingCell?.id === engineer.id && editingCell?.field === 'phone' ? (
                      <input
                        type="text"
                        value={engineer.phone}
                        onChange={(e) => handleInputChange(e, engineer.id, 'phone')}
                        onBlur={(e) => handleInputBlur(engineer.id, 'phone', e.target.value)}
                        className="w-full p-1 border rounded"
                      />
                    ) : (
                      engineer.phone
                    )}
                  </td>
                  <td 
                    onClick={() => handleCellClick(engineer.id, 'team')}
                    className="cursor-pointer hover:bg-gray-50"
                  >
                    {editingCell?.id === engineer.id && editingCell?.field === 'team' ? (
                      <input
                        type="text"
                        value={engineer.team}
                        onChange={(e) => handleInputChange(e, engineer.id, 'team')}
                        onBlur={(e) => handleInputBlur(engineer.id, 'team', e.target.value)}
                        className="w-full p-1 border rounded"
                      />
                    ) : (
                      engineer.team
                    )}
                  </td>
                  <td 
                    onClick={() => handleCellClick(engineer.id, 'specialization')}
                    className="cursor-pointer hover:bg-gray-50"
                  >
                    {editingCell?.id === engineer.id && editingCell?.field === 'specialization' ? (
                      <input
                        type="text"
                        value={engineer.specialization}
                        onChange={(e) => handleInputChange(e, engineer.id, 'specialization')}
                        onBlur={(e) => handleInputBlur(engineer.id, 'specialization', e.target.value)}
                        className="w-full p-1 border rounded"
                      />
                    ) : (
                      engineer.specialization
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
      
      <AnimatePresence>
        {selectedEngineer && (
          <motion.div 
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseDetails}
          >
            <motion.div 
              className="bg-white rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
              initial={{ scale: 0.9, opacity: 1 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={e => e.stopPropagation()}
            >
              <div className="relative">
                <div className="h-48 bg-gradient-to-r from-blue-500 to-indigo-600">
                  {selectedEngineer.photo && (
                    <img 
                      src={selectedEngineer.photo} 
                      alt={selectedEngineer.name} 
                      className="w-full h-full object-cover opacity-50"
                    />
                  )}
                  <button 
                    onClick={handleCloseDetails}
                    className="absolute top-4 right-4 bg-white/20 hover:bg-white/40 rounded-full p-2 text-white"
                  >
                    <X size={20} />
                  </button>
                </div>
                
                <div className="absolute bottom-0 transform translate-y-1/2 left-8">
                  <div className="w-32 h-32 rounded-full border-4 border-white overflow-hidden bg-white">
                    {selectedEngineer.photo ? (
                      <img 
                        src={selectedEngineer.photo} 
                        alt={selectedEngineer.name} 
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-400 to-purple-500">
                        <span className="text-4xl font-bold text-white">
                          {selectedEngineer.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="pt-20 px-8 pb-8">
                <div className="flex flex-col md:flex-row justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">{selectedEngineer.name}</h2>
                    <p className="text-gray-600">{selectedEngineer.role}</p>
                    
                    <div className="flex flex-wrap gap-2 mt-2">
                      {selectedEngineer.certifications.map((cert, index) => (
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
                  
                  <div className="mt-4 md:mt-0 flex flex-col items-start md:items-end">
                    <span className="inline-flex items-center px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                      {selectedEngineer.availability}
                    </span>
                    <span className="text-gray-500 text-sm mt-1">
                      Team: {selectedEngineer.team}
                    </span>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                  <div>
                    <h3 className="text-lg font-semibold mb-4 border-b pb-2">Contact Information</h3>
                    
                    <div className="space-y-4">
                      <div className="flex items-center">
                        <Mail size={20} className="text-blue-500 mr-3" />
                        <div>
                          <p className="text-sm text-gray-500">Email</p>
                          <p className="font-medium">{selectedEngineer.email}</p>
                          <button 
                            className="text-blue-500 text-sm hover:underline mt-1"
                            onClick={() => {
                              navigator.clipboard.writeText(selectedEngineer.email);
                              alert('Email copied to clipboard!');
                            }}
                          >
                            Copy to clipboard
                          </button>
                        </div>
                      </div>
                      
                      <div className="flex items-center">
                        <Phone size={20} className="text-green-500 mr-3" />
                        <div>
                          <p className="text-sm text-gray-500">Phone</p>
                          <p className="font-medium">{selectedEngineer.phone}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center">
                        <Users size={20} className="text-purple-500 mr-3" />
                        <div>
                          <p className="text-sm text-gray-500">Team</p>
                          <p className="font-medium">{selectedEngineer.team}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center">
                        <Briefcase size={20} className="text-orange-500 mr-3" />
                        <div>
                          <p className="text-sm text-gray-500">Specialization</p>
                          <p className="font-medium">{selectedEngineer.specialization}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold mb-4 border-b pb-2">Assigned Buildings</h3>
                    
                    {getEngineerBuildings(selectedEngineer.id).length > 0 ? (
                      <div className="space-y-4">
                        {getEngineerBuildings(selectedEngineer.id).map(building => (
                          <div key={building.id} className="flex items-start p-3 bg-gray-50 rounded-lg">
                            <Building size={20} className="text-blue-500 mr-3 mt-1" />
                            <div>
                              <p className="font-medium">{building.id} - {building.name}</p>
                              <p className="text-sm text-gray-600">{building.location}</p>
                              <p className="text-xs text-gray-500 mt-1">PM: {building.project_manager}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-gray-500 italic">No buildings currently assigned.</p>
                    )}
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

export default EngineersPage;