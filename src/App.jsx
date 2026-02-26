import { useEffect } from 'react';
import { Route, Routes } from 'react-router-dom';
import useTaskManager from './hooks/useTaskManager';
import Header from './components/Header/Header';
import HomePage from './pages/HomePage';
import DashboardPage from './pages/DashboardPage';
import AboutPage from './pages/AboutPage';
import NotFoundPage from './pages/NotFoundPage';
import './App.css';

// App chỉ chịu trách nhiệm render layout và kết nối các component với nhau (SRP)
function App() {
  const { tasks, addTask, deleteTask, toggleTaskCompletion } = useTaskManager();

  // 3. Chạy SAU mỗi lần render: Theo dõi component hoạt động
  useEffect(() => {
    console.log('🔄 App Component rendered/updated!');
  });

  // 4. Cleanup function: Tạo và dọn dẹp bộ đếm thời gian khi unmount
  useEffect(() => {
    const timer = setInterval(() => {
      console.log('⏱️ Clock ticking...');
    }, 30000); // 30s một lần để quan sát console

    return () => {
      console.log('🧹 Cleaning up timer...');
      clearInterval(timer);
    };
  }, []);

  return (
    <div className="app">
      <Header taskCount={tasks.length} />
      <main className="main-content">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                tasks={tasks}
                addTask={addTask}
                deleteTask={deleteTask}
                toggleTaskCompletion={toggleTaskCompletion}
              />
            }
          />
          <Route path="/dashboard" element={<DashboardPage tasks={tasks} />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;

// import { useState, useEffect } from 'react';
// import useTaskManager from './hooks/useTaskManager';
// import Header from './components/Header/Header';
// import TaskForm from './components/TaskForm/TaskForm';
// import TaskList from './components/TaskList/TaskList';
// import TaskStats from './components/TaskStats/TaskStats';
// import TaskFilter from './components/TaskFilter/TaskFilter';
// import {Routes, Route} from 'react-router-dom';
// import './App.css';

// // App chỉ chịu trách nhiệm render layout và kết nối các component với nhau (SRP)
// function App() {
//   const { tasks, addTask, deleteTask, toggleTaskCompletion } = useTaskManager();

//   const [searchQuery, setSearchQuery] = useState('');
//   const [filter, setFilter] = useState('all');

//   const filteredTasks = tasks.filter(task => {
//     const titleMatch = task.title && task.title.toLowerCase().includes(searchQuery.toLowerCase());
//     const descMatch = task.description && task.description.toLowerCase().includes(searchQuery.toLowerCase());
//     const matchesSearch = titleMatch || descMatch;

//     if (filter === 'completed') return matchesSearch && task.isCompleted;
//     if (filter === 'pending') return matchesSearch && !task.isCompleted;
//     return matchesSearch;
//   });

//   // 3. Chạy SAU mỗi lần render: Theo dõi component hoạt động
//   useEffect(() => {
//     console.log('🔄 App Component rendered/updated!');
//   });

//   // 4. Cleanup function: Tạo và dọn dẹp bộ đếm thời gian khi unmount
//   useEffect(() => {
//     const timer = setInterval(() => {
//       console.log('⏱️ Clock ticking...');
//     }, 30000); // 30s một lần để quan sát console

//     return () => {
//       console.log('🧹 Cleaning up timer...');
//       clearInterval(timer);
//     };
//   }, []);

//   return (
//     <div className="app">
//       <Header taskCount={tasks.length} />
//       <main className="main-content">
//         <TaskStats tasks={tasks} />
//         <TaskForm onAdd={addTask} />
//         <TaskFilter
//           filter={filter}
//           onFilterChange={setFilter}
//           searchQuery={searchQuery}
//           onSearchChange={setSearchQuery}
//         />
//         <TaskList
//           tasks={filteredTasks}
//           onDelete={deleteTask}
//           onToggle={toggleTaskCompletion}
//         />
//       </main>
//     </div>
//   );
// }

// export default App;