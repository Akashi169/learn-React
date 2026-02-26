import { useState } from 'react';
import TaskForm from '../components/TaskForm/TaskForm';
import TaskList from '../components/TaskList/TaskList';
import TaskFilter from '../components/TaskFilter/TaskFilter';

function HomePage({ tasks, addTask, deleteTask, toggleTaskCompletion }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [filter, setFilter] = useState('all');

    const filteredTasks = tasks.filter(task => {
        const titleMatch = task.title && task.title.toLowerCase().includes(searchQuery.toLowerCase());
        const descMatch = task.description && task.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesSearch = titleMatch || descMatch;

        if (filter === 'completed') return matchesSearch && task.isCompleted;
        if (filter === 'pending') return matchesSearch && !task.isCompleted;
        return matchesSearch;
    });

    return (
        <div className="home-page">
            <TaskForm onAdd={addTask} />
            <TaskFilter
                filter={filter}
                onFilterChange={setFilter}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
            />
            <TaskList
                tasks={filteredTasks}
                onDelete={deleteTask}
                onToggle={toggleTaskCompletion}
            />
        </div>
    );
}

export default HomePage;
