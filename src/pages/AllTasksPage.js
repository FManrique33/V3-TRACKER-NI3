import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { List, Search } from 'lucide-react';
import { supabase } from '../utils/supabaseClient';

const AllTasksPage = () => {
  const [tasks, setTasks] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [editingCell, setEditingCell] = useState(null); // { id: taskId, field: 'fieldName' }

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const { data, error } = await supabase.from('tasks').select('*');
    if (error) console.error('Error fetching tasks:', error);
    else setTasks(data);
  };

  const handleCellClick = (id, field) => {
    setEditingCell({ id, field });
  };

  const handleInputChange = (e, id, field) => {
    const newValue = e.target.value;
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === id ? { ...task, [field]: newValue } : task
      )
    );
  };

  const handleInputBlur = async (id, field, value) => {
    setEditingCell(null);
    const updateData = { [field]: value };
    if (field === 'scheduled_date' && value === '') {
      updateData.scheduled_date = null;
      updateData.is_scheduled = false;
    } else if (field === 'scheduled_date' && value !== '') {
      updateData.is_scheduled = true;
    }

    const { error } = await supabase
      .from('tasks')
      .update(updateData)
      .eq('id', id);

    if (error) {
      console.error('Error updating task:', error);
      alert('Failed to update task.');
      // Optionally, revert the change in UI if update fails
      fetchTasks(); 
    }
  };

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = searchTerm === '' ||
      task.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.building.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (task.responsible_engineer && task.responsible_engineer.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesStatus = filterStatus === 'all' || task.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Completed':
        return 'bg-green-100 text-green-800';
      case 'In Progress':
        return 'bg-blue-100 text-blue-800';
      case 'Scheduled':
        return 'bg-yellow-100 text-yellow-800';
      case 'Cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="container py-6">
      <motion.div
        className="bg-white rounded-lg shadow-md p-6 mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <List size={24} className="text-blue-500" />
            All Tasks
          </h2>

          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search size={16} className="text-gray-500" />
              </div>
              <input
                type="text"
                placeholder="Search tasks..."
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
              <option value="all">All Statuses</option>
              <option value="Scheduled">Scheduled</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full bg-white">
            <thead>
              <tr>
                <th>ID</th>
                <th>Description</th>
                <th>Building</th>
                <th>Type</th>
                <th>Pour ID</th>
                <th>Engineer</th>
                <th>Team</th>
                <th>Scheduled Date</th>
                <th>Status</th>
                <th>Created At</th>
              </tr>
            </thead>
            <tbody>
              {filteredTasks.length === 0 ? (
                <tr>
                  <td colSpan="10" className="text-center py-4 text-gray-500">No tasks found.</td>
                </tr>
              ) : (
                filteredTasks.map(task => (
                  <tr key={task.id}>
                    <td className="font-semibold">{task.id}</td>
                    <td 
                      onClick={() => handleCellClick(task.id, 'description')}
                      className="cursor-pointer hover:bg-gray-50"
                    >
                      {editingCell?.id === task.id && editingCell?.field === 'description' ? (
                        <input
                          type="text"
                          value={task.description}
                          onChange={(e) => handleInputChange(e, task.id, 'description')}
                          onBlur={(e) => handleInputBlur(task.id, 'description', e.target.value)}
                          autoFocus
                          className="w-full p-1 border rounded"
                        />
                      ) : (
                        task.description
                      )}
                    </td>
                    <td 
                      onClick={() => handleCellClick(task.id, 'building')}
                      className="cursor-pointer hover:bg-gray-50"
                    >
                      {editingCell?.id === task.id && editingCell?.field === 'building' ? (
                        <input
                          type="text"
                          value={task.building}
                          onChange={(e) => handleInputChange(e, task.id, 'building')}
                          onBlur={(e) => handleInputBlur(task.id, 'building', e.target.value)}
                          className="w-full p-1 border rounded"
                        />
                      ) : (
                        task.building
                      )}
                    </td>
                    <td 
                      onClick={() => handleCellClick(task.id, 'task_type')}
                      className="cursor-pointer hover:bg-gray-50"
                    >
                      {editingCell?.id === task.id && editingCell?.field === 'task_type' ? (
                        <input
                          type="text"
                          value={task.task_type}
                          onChange={(e) => handleInputChange(e, task.id, 'task_type')}
                          onBlur={(e) => handleInputBlur(task.id, 'task_type', e.target.value)}
                          className="w-full p-1 border rounded"
                        />
                      ) : (
                        task.task_type
                      )}
                    </td>
                    <td 
                      onClick={() => handleCellClick(task.id, 'pour_id')}
                      className="cursor-pointer hover:bg-gray-50"
                    >
                      {editingCell?.id === task.id && editingCell?.field === 'pour_id' ? (
                        <input
                          type="text"
                          value={task.pour_id || ''}
                          onChange={(e) => handleInputChange(e, task.id, 'pour_id')}
                          onBlur={(e) => handleInputBlur(task.id, 'pour_id', e.target.value)}
                          className="w-full p-1 border rounded"
                        />
                      ) : (
                        task.pour_id || 'N/A'
                      )}
                    </td>
                    <td 
                      onClick={() => handleCellClick(task.id, 'responsible_engineer')}
                      className="cursor-pointer hover:bg-gray-50"
                    >
                      {editingCell?.id === task.id && editingCell?.field === 'responsible_engineer' ? (
                        <input
                          type="text"
                          value={task.responsible_engineer || ''}
                          onChange={(e) => handleInputChange(e, task.id, 'responsible_engineer')}
                          onBlur={(e) => handleInputBlur(task.id, 'responsible_engineer', e.target.value)}
                          className="w-full p-1 border rounded"
                        />
                      ) : (
                        task.responsible_engineer || 'N/A'
                      )}
                    </td>
                    <td 
                      onClick={() => handleCellClick(task.id, 'team_assignment')}
                      className="cursor-pointer hover:bg-gray-50"
                    >
                      {editingCell?.id === task.id && editingCell?.field === 'team_assignment' ? (
                        <input
                          type="text"
                          value={task.team_assignment || ''}
                          onChange={(e) => handleInputChange(e, task.id, 'team_assignment')}
                          onBlur={(e) => handleInputBlur(task.id, 'team_assignment', e.target.value)}
                          className="w-full p-1 border rounded"
                        />
                      ) : (
                        task.team_assignment || 'N/A'
                      )}
                    </td>
                    <td 
                      onClick={() => handleCellClick(task.id, 'scheduled_date')}
                      className="cursor-pointer hover:bg-gray-50"
                    >
                      {editingCell?.id === task.id && editingCell?.field === 'scheduled_date' ? (
                        <input
                          type="date"
                          value={task.scheduled_date || ''}
                          onChange={(e) => handleInputChange(e, task.id, 'scheduled_date')}
                          onBlur={(e) => handleInputBlur(task.id, 'scheduled_date', e.target.value)}
                          className="w-full p-1 border rounded"
                        />
                      ) : (
                        task.scheduled_date ? format(new Date(task.scheduled_date), 'dd/MM/yyyy') : 'N/A'
                      )}
                    </td>
                    <td 
                      onClick={() => handleCellClick(task.id, 'status')}
                      className="cursor-pointer hover:bg-gray-50"
                    >
                      {editingCell?.id === task.id && editingCell?.field === 'status' ? (
                        <select
                          value={task.status}
                          onChange={(e) => handleInputChange(e, task.id, 'status')}
                          onBlur={(e) => handleInputBlur(task.id, 'status', e.target.value)}
                          autoFocus
                          className="w-full p-1 border rounded"
                        >
                          <option value="Scheduled">Scheduled</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Completed">Completed</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      ) : (
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBadge(task.status)}`}>
                          {task.status}
                        </span>
                      )}
                    </td>
                    <td>{task.created_at ? format(new Date(task.created_at), 'dd/MM/yyyy') : 'N/A'}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
};

export default AllTasksPage;