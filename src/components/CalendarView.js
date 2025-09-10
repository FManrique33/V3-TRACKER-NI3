import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { format, startOfWeek, endOfWeek, eachDayOfInterval, isSameDay, isToday, parseISO, addWeeks, subWeeks } from 'date-fns';
import { enUS } from 'date-fns/locale';

const CalendarView = ({ tasks, onTaskClick, onDateClick, onDropTask }) => {
  const [currentWeekStart, setCurrentWeekStart] = useState(startOfWeek(new Date(), { weekStartsOn: 1 })); // Monday as start of week
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [draggedTask, setDraggedTask] = useState(null);
  const [dragOverDate, setDragOverDate] = useState(null);

  const daysInView = eachDayOfInterval({
    start: currentWeekStart,
    end: addWeeks(currentWeekStart, 1), // Current week + next week
  });

  const handlePrevWeek = () => {
    setCurrentWeekStart(prev => subWeeks(prev, 1));
  };

  const handleNextWeek = () => {
    setCurrentWeekStart(prev => addWeeks(prev, 1));
  };

  const handleDragStart = (e, task) => {
    setDraggedTask(task);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("application/json", JSON.stringify(task)); // Store task data
  };

  const handleDragOver = (e, date) => {
    e.preventDefault(); // Allow drop
    e.dataTransfer.dropEffect = "move";
    setDragOverDate(date);
  };

  const handleDragLeave = () => {
    setDragOverDate(null);
  };

  const handleDrop = (e, date) => {
    e.preventDefault();
    setDragOverDate(null);
    
    try {
      // Try to get the task from dataTransfer
      const taskData = e.dataTransfer.getData("application/json");
      if (taskData) {
        const task = JSON.parse(taskData);
        onDropTask(task.id, format(date, 'yyyy-MM-dd'));
      } else if (draggedTask) {
        // Fallback to the state if dataTransfer doesn't work
        onDropTask(draggedTask.id, format(date, 'yyyy-MM-dd'));
      }
    } catch (error) {
      console.error("Error handling drop:", error);
      // If JSON parsing fails, try the fallback
      if (draggedTask) {
        onDropTask(draggedTask.id, format(date, 'yyyy-MM-dd'));
      }
    }
    
    setDraggedTask(null);
  };

  const getTasksForDay = (day) => {
    return tasks.filter(task => 
      task.scheduled_date && isSameDay(parseISO(task.scheduled_date), day)
    );
  };

  return (
    <motion.div 
      className="bg-white rounded-lg shadow-md p-6 mb-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <CalendarIcon size={24} className="text-blue-500" />
          Weekly Schedule
        </h2>
        <div className="flex items-center gap-2">
          <button 
            onClick={handlePrevWeek} 
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
          >
            <ChevronLeft size={20} />
          </button>
          <span className="text-lg font-semibold">
            {format(currentWeekStart, 'MMM d', { locale: enUS })} - {format(addWeeks(currentWeekStart, 1), 'MMM d, yyyy', { locale: enUS })}
          </span>
          <button 
            onClick={handleNextWeek} 
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 text-center text-sm font-medium text-gray-500 mb-2">
        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
          <div key={day}>{day}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {daysInView.map((day, index) => {
          const dayTasks = getTasksForDay(day);
          const isSelected = isSameDay(day, selectedDate);
          const today = isToday(day);
          const isDragOver = dragOverDate && isSameDay(day, dragOverDate);

          return (
            <div
              key={index}
              className={`h-32 p-1 rounded-md border ${
                today ? 'border-blue-500 bg-blue-50' : 'border-gray-200 bg-white'
              } ${isSelected ? 'ring-2 ring-blue-300' : ''}
              ${isDragOver ? 'bg-blue-100 border-blue-400' : ''}
              flex flex-col overflow-hidden relative cursor-pointer transition-colors duration-200
              `}
              onClick={() => { setSelectedDate(day); onDateClick(day); }}
              onDragOver={(e) => handleDragOver(e, day)}
              onDragLeave={handleDragLeave}
              onDrop={(e) => handleDrop(e, day)}
            >
              <span className={`text-xs font-semibold ${today ? 'text-blue-700' : 'text-gray-800'}`}>
                {format(day, 'd')}
              </span>
              <div className="flex-1 overflow-y-auto scrollbar-hide">
                {dayTasks.map(task => (
                  <motion.div
                    key={task.id}
                    className={`${
                      task.status === 'Completed' ? 'bg-green-200 text-green-800' :
                      task.status === 'In Progress' ? 'bg-blue-200 text-blue-800' :
                      'bg-yellow-200 text-yellow-800'
                    } text-xs rounded-sm px-1 py-0.5 mb-0.5 truncate cursor-grab`}
                    onClick={(e) => { e.stopPropagation(); onTaskClick(task); }}
                    draggable
                    onDragStart={(e) => handleDragStart(e, task)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {task.description}
                  </motion.div>
                ))}
              </div>
              {dayTasks.length > 2 && (
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-white to-transparent h-6 flex items-end justify-center text-xs text-gray-500">
                  +{dayTasks.length - 2} more
                </div>
              )}
            </div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default CalendarView;