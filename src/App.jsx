
import React, { useState } from 'react';
import { FaEdit, FaTrash } from 'react-icons/fa';
import './App.css';


const initialTasks = [
  { id: 1, title: 'Finishing Wireframe', completed: false, date: '2025-11-27' },
  { id: 2, title: 'Meeting with team', completed: false, date: '2025-11-27'},
  { id: 3, title: 'Buy a cat food', completed: true, date: '2025-11-27'},
  { id: 4, title: 'Finishing daily commission', completed: true, date: '2025-11-27' },
];

function App() {
  const [currentScreen, setCurrentScreen] = useState('getStarted');
  const [tasks, setTasks] = useState(initialTasks);
  const [showAddTask, setShowAddTask] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    date: new Date().toISOString().split("T")[0],
    id: null
  });

  const filteredTasks = tasks.filter(task =>
    task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    task.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );


  const addOrUpdateTask = () => {
    if (!newTask.title.trim()) return;

    if (newTask.id) {
      setTasks(tasks.map(task => task.id === newTask.id ? { ...task, ...newTask } : task));
    } else {
   
      setTasks([
        ...tasks,
        {
          ...newTask,
          id: Date.now(),
          completed: false,
          priority: 'Medium'
        }
      ]);
    }

    setNewTask({
      title: '',
      description: '',
      date: new Date().toISOString().split("T")[0],
      id: null
    });

    setShowAddTask(false);
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const updateTask = (id, updates) => {
    setTasks(tasks.map(task => task.id === id ? { ...task, ...updates } : task));
  };

  const handleEditTask = (id) => {
    const taskToEdit = tasks.find(t => t.id === id);
    if (taskToEdit) {
      setNewTask({ ...taskToEdit });
      setShowAddTask(true);
    }
  };

  if (currentScreen === 'getStarted') {
    return <GetStarted onGetStarted={() => setCurrentScreen('home')} />;
  }

  return (
    <div className="app">
      <Home
        tasks={filteredTasks}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onToggleTask={toggleTask}
        onDeleteTask={deleteTask}
        onUpdateTask={updateTask}
        showAddTask={showAddTask}
        onToggleAddTask={() => setShowAddTask(!showAddTask)}
        newTask={newTask}
        onNewTaskChange={setNewTask}
        onAddTask={addOrUpdateTask}
        onEditTask={handleEditTask}
      />
    </div>
  );
}



function GetStarted({ onGetStarted }) {
  return (
    <div className="get-started">
      <div className="wave-pattern"></div>
      <h1 className="title">Manage What To Do</h1>
      <p className="subtitle">The best way to manage what you have to do, don't forget your plans</p>
      <button className="get-started-btn" onClick={onGetStarted}>
        Get Started
      </button>
    </div>
  );
}



function Home({
  tasks,
  searchQuery,
  onSearchChange,
  onToggleTask,
  onDeleteTask,
  onUpdateTask,
  showAddTask,
  onToggleAddTask,
  newTask,
  onNewTaskChange,
  onAddTask,
  onEditTask
}) {

  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

  const getMonthDates = (month, year) => {
    const firstDayOfMonth = new Date(year, month, 1);
    const lastDayOfMonth = new Date(year, month + 1, 0);
    const dates = [];
    const startDay = firstDayOfMonth.getDay();
    const totalDays = lastDayOfMonth.getDate();

    for (let i = 0; i < startDay; i++) dates.push(null);
    for (let day = 1; day <= totalDays; day++) {
      const dateObj = new Date(year, month, day);
      dates.push({
        dayNumber: day,
        fullDate: dateObj.toISOString().split("T")[0],
        isToday: dateObj.toDateString() === new Date().toDateString()
      });
    }

    return dates;
  };

  const prevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const nextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const todayTasks = tasks.filter(task =>
    new Date(task.date).toDateString() === new Date().toDateString()
  );

  const completedCount = todayTasks.filter(t => t.completed).length;
  const totalToday = todayTasks.length;

  const weeklyComplete = tasks.filter(t => t.completed).length;
  const weeklyTotal = tasks.length;

  return (
    <div className="home">

      {/* Header */}
      <header className="header">
       

        <input
          type="text"
          className="search-input"
          placeholder="Search for a task"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />

   
      </header>


      <div className="calendar-header">
        <button onClick={prevMonth}>◀</button>
        <h3>{new Date(currentYear, currentMonth).toLocaleString('default', { month: 'long', year: 'numeric' })}</h3>
        <button onClick={nextMonth}>▶</button>
      </div>

      <div className="calendar-grid">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
          <div key={d} className="calendar-day-name">{d}</div>
        ))}

        {getMonthDates(currentMonth, currentYear).map((dayObj, index) => (
          <div key={index} className={`calendar-day ${dayObj?.isToday ? 'active' : ''}`}>
            {dayObj?.dayNumber || ''}
          </div>
        ))}
      </div>


      <div className="summary-cards">
        <div className="card complete">
          <div className="checkmark">✓</div>
          <div className="card-text">
            <h3>Task Complete</h3>
            <p>{weeklyComplete} Total</p>
          </div>
        </div>

        <div className="card pending">
          <div className="xmark">✕</div>
          <div className="card-text">
            <h3>Task Pending</h3>
            <p>{weeklyTotal - weeklyComplete} Total</p>
          </div>
        </div>
      </div>


      <div className="weekly-progress">
        <h3>Overall Progress</h3>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${(weeklyComplete / weeklyTotal) * 100 || 0}%` }}
          ></div>
        </div>
      </div>


      <div className="tasks-section">
        <div className="section-header">
          <h3>Tasks Today ({totalToday})</h3>
        </div>

        <ul className="tasks-list">
          {todayTasks.map(task => (
            <li key={task.id} className="task-item">
              <label className="checkbox-container">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => onToggleTask(task.id)}
                />
                <span className="checkmark"></span>
              </label>

              <div className="task-content">
                <span className={task.completed ? 'completed' : ''}>{task.title}</span>
              </div>

              <div className="task-actions">
               <button onClick={() => onEditTask(task.id)}>
  <FaEdit size={16} color="#667eea" />
</button>
<button onClick={() => onDeleteTask(task.id)}>
  <FaTrash size={16} color="#dc3545" />
</button>

              </div>
            </li>
          ))}
        </ul>
      </div>


      <button className="add-btn" onClick={onToggleAddTask}>+</button>


      {showAddTask && (
        <div className="modal-overlay">
          <div className="modal">

            <div className="modal-header">
              <h2>{newTask.id ? 'Edit Task' : 'Add New Task'}</h2>
              <button className="close-btn" onClick={onToggleAddTask}>✕</button>
            </div>

            <input
              type="text"
              className="task-title-input"
              placeholder="Task title"
              value={newTask.title}
              onChange={(e) => onNewTaskChange({ ...newTask, title: e.target.value })}
            />

            <input
              type="date"
              className="date-input"
              value={newTask.date}
              onChange={(e) => onNewTaskChange({ ...newTask, date: e.target.value })}
            />

            <textarea
              className="description-input"
              placeholder="Add Description"
              value={newTask.description}
              onChange={(e) => onNewTaskChange({ ...newTask, description: e.target.value })}
            ></textarea>

            <button className="create-task-btn" onClick={onAddTask}>
              {newTask.id ? 'Update Task' : 'Create Task'}
            </button>

          </div>
        </div>
      )}
    </div>
  );
}

export default App;
