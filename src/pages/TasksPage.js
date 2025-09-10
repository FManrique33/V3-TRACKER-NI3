import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TaskForm from '../components/TaskForm';
import TaskCard from '../components/TaskCard';
import CalendarView from '../components/CalendarView';
import { AlertCircle, CheckCircle, Calendar, Inbox, X } from 'lucide-react';
import { parseISO } from 'date-fns';
import { supabase } from '../utils/supabaseClient';

const TasksPage = ({ userRole }) => {
  const [tasks, setTasks] = useState([]);
  const [buildings, setBuildings] = useState([]);
  const [engineers, setEngineers] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  
  useEffect(() => {
    const fetchAllData = async () => {
      const { data: tasksData, error: tasksError } = await supabase.from('tasks').select('*');
      const { data: buildingsData, error: buildingsError } = await supabase.from('buildings').select('*');
      const { data: engineersData, error: engineersError } = await supabase.from('engineers').select('*');

      if (tasksError) console.error('Error fetching tasks:', tasksError);
      else setTasks(tasksData);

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

  const handleAddTask = (newTask) => {
    setTasks(prev => [newTask, ...prev]);
  };

  const handleUpdateTask = (updatedTask) => {
    setTasks(prev => prev.map(task => 
      task.id === updatedTask.id ? updatedTask : task
    ));
    setEditingTask(null); // Clear editing state
  };

  const handleDeleteTask = async (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      const { error } = await supabase.from('tasks').delete().eq('id', taskId);
      if (error) {
        console.error('Error deleting task:', error);
        alert('Failed to delete task.');
      } else {
        setTasks(prev => prev.filter(task => task.id !== taskId));
      }
    }
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
  };

  const handleCancelEdit = () => {
    setEditingTask(null);
  };

  const handleTaskClickInCalendar = (task) => {
    handleEditTask(task);
  };

  const handleDateClickInCalendar = (date) => {
    // Optionally, pre-fill the form with the clicked date for new task creation
    console.log("Date clicked in calendar:", date);
  };

  const handleDropTaskOnCalendar = async (taskId, newDate) => {
    const { data, error } = await supabase
      .from('tasks')
      .update({ scheduled_date: newDate, is_scheduled: true, status: 'Scheduled' })
      .eq('id', taskId);

    if (error) {
      console.error('Error updating task date:', error);
      alert('Failed to update task date.');
    } else {
      setTasks(prevTasks => 
        prevTasks.map(task => 
          task.id === taskId 
            ? { ...task, scheduled_date: newDate, is_scheduled: true, status: 'Scheduled' } 
            : task
        )
      );
    }
  };

  // Handle drag over for inbox containers
  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  // Handle drop on scheduled inbox
  const handleDropOnScheduled = async (e) => {
    e.preventDefault();
    try {
      const taskData = e.dataTransfer.getData("application/json");
      if (taskData) {
        const task = JSON.parse(taskData);
        if (!task.is_scheduled) {
          const today = new Date().toISOString().split('T')[0];
          const { data, error } = await supabase
            .from('tasks')
            .update({ is_scheduled: true, status: 'Scheduled', scheduled_date: today })
            .eq('id', task.id);

          if (error) {
            console.error('Error moving task to scheduled:', error);
            alert('Failed to move task to scheduled.');
          } else {
            setTasks(prevTasks => 
              prevTasks.map(t => 
                t.id === task.id 
                  ? { ...t, is_scheduled: true, status: 'Scheduled', scheduled_date: today } 
                  : t
              )
            );
          }
        }
      }
    } catch (error) {
      console.error("Error handling drop on scheduled:", error);
    }
  };

  // Handle drop on unscheduled inbox
  const handleDropOnUnscheduled = async (e) => {
    e.preventDefault();
    try {
      const taskData = e.dataTransfer.getData("application/json");
      if (taskData) {
        const task = JSON.parse(taskData);
        if (task.is_scheduled) {
          const { data, error } = await supabase
            .from('tasks')
            .update({ is_scheduled: false, status: 'In Progress', scheduled_date: null })
            .eq('id', task.id);

          if (error) {
            console.error('Error moving task to unscheduled:', error);
            alert('Failed to move task to unscheduled.');
          } else {
            setTasks(prevTasks => 
              prevTasks.map(t => 
                t.id === task.id 
                  ? { ...t, is_scheduled: false, status: 'In Progress', scheduled_date: null } 
                  : t
              )
            );
          }
        }
      }
    } catch (error) {
      console.error("Error handling drop on unscheduled:", error);
    }
  };

  const scheduledTasks = tasks.filter(task => task.is_scheduled);
  const unscheduledTasks = tasks.filter(task => !task.is_scheduled);
  
  return (
    <div className="container py-6">
      <TaskForm 
        onAddTask={handleAddTask} 
        onUpdateTask={handleUpdateTask}
        editingTask={editingTask}
        onCancelEdit={handleCancelEdit}
        userRole={userRole} 
        buildings={buildings}
        engineers={engineers}
      />
      
      {/* Calendar View */}
      <CalendarView 
        tasks={scheduledTasks} // Only show scheduled tasks in calendar
        onTaskClick={handleTaskClickInCalendar}
        onDateClick={handleDateClickInCalendar}
        onDropTask={handleDropTaskOnCalendar}
      />

      {/* Unscheduled Inbox */}
      <motion.div 
        className="bg-white rounded-lg shadow-md p-6 mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        onDragOver={handleDragOver}
        onDrop={handleDropOnUnscheduled}
      >
        <div className="flex items-center mb-4">
          <Inbox size={24} className="text-red-500 mr-2" />
          <h2 className="text-xl font-bold">Unscheduled Inbox ({unscheduledTasks.length})</h2>
        </div>
        
        {unscheduledTasks.length === 0 ? (
          <div className="text-center py-6 text-gray-500 italic">
            No unscheduled tasks. Time to relax!
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <AnimatePresence>
              {unscheduledTasks.map(task => (
                <TaskCard 
                  key={task.id} 
                  task={task} 
                  onEdit={handleEditTask} 
                  onDelete={handleDeleteTask}
                />
              ))}
            </AnimatePresence>
          </div>
        )}
      </motion.div>

      {/* Scheduled Inbox */}
      <motion.div 
        className="bg-white rounded-lg shadow-md p-6 mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
        onDragOver={handleDragOver}
        onDrop={handleDropOnScheduled}
      >
        <div className="flex items-center mb-4">
          <Calendar size={24} className="text-blue-500 mr-2" />
          <h2 className="text-xl font-bold">Scheduled Inbox ({scheduledTasks.length})</h2>
        </div>
        
        {scheduledTasks.length === 0 ? (
          <div className="text-center py-6 text-gray-500 italic">
            No scheduled tasks. Get to work!
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <AnimatePresence>
              {scheduledTasks.map(task => (
                <TaskCard 
                  key={task.id} 
                  task={task} 
                  onEdit={handleEditTask} 
                  onDelete={handleDeleteTask}
                />
              ))}
            </AnimatePresence>
          </div>
        )}
      </motion.div>
      
      {userRole === "admin" && (
        <motion.div 
          className="bg-white rounded-lg shadow-md p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.3 }}
        >
          <div className="flex items-center mb-4">
            <CheckCircle className="text-green-500 mr-2" size={24} />
            <h2 className="text-xl font-bold">Task Statistics</h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className="bg-blue-50 rounded-lg p-4 border border-blue-100">
              <h3 className="text-lg font-semibold text-blue-700">Total Tasks</h3>
              <p className="text-3xl font-bold text-blue-800">{tasks.length}</p>
            </div>
            
            <div className="bg-green-50 rounded-lg p-4 border border-green-100">
              <h3 className="text-lg font-semibold text-green-700">Completed</h3>
              <p className="text-3xl font-bold text-green-800">
                {tasks.filter(t => t.status === 'Completed').length}
              </p>
            </div>
            
            <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-100">
              <h3 className="text-lg font-semibold text-yellow-700">Scheduled</h3>
              <p className="text-3xl font-bold text-yellow-800">
                {scheduledTasks.length}
              </p>
            </div>
            
            <div className="bg-purple-50 rounded-lg p-4 border border-purple-100">
              <h3 className="text-lg font-semibold text-purple-700">In Progress</h3>
              <p className="text-3xl font-bold text-purple-800">
                {tasks.filter(t => t.status === 'In Progress').length}
              </p>
            </div>
          </div>
        </motion.div>
      )}

      <AnimatePresence>
        {editingTask && (
          <motion.div
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCancelEdit}
          >
            <motion.div
              className="bg-white rounded-lg shadow-xl max-w-2xl w-full relative"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={e => e.stopPropagation()}
            >
              <button
                onClick={handleCancelEdit}
                className="absolute top-3 right-3 bg-gray-200 hover:bg-gray-300 rounded-full p-2 text-gray-700"
                title="Close"
              >
                <X size={20} />
              </button>
              <TaskForm 
                onUpdateTask={handleUpdateTask}
                editingTask={editingTask}
                onCancelEdit={handleCancelEdit}
                userRole={userRole}
                isModal={true}
                buildings={buildings}
                engineers={engineers}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TasksPage;