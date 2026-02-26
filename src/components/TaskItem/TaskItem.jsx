import './TaskItem.css';

function TaskItem({ task, onDelete, onToggle }) {
    // Tách ra hàm riêng thay vì inline arrow trong JSX: dễ đọc và dễ thêm confirm dialog sau này
    const handleDeleteClick = () => onDelete(task.id);
    const handleToggleClick = () => onToggle(task.id);

    return (
        <div className={`task-item ${task.isCompleted ? 'completed' : ''}`}>
            <input
                type="checkbox"
                checked={task.isCompleted}
                onChange={handleToggleClick}
            />
            <div className="task-content">
                <h3 className="task-title">{task.title}</h3>
                <p className="task-description">{task.description}</p>
                <div className="task-meta">
                    <span className={`task-priority priority-${task.priority.toLowerCase()}`}>
                        {task.priority}
                    </span>
                    <span className="task-category">{task.category}</span>
                </div>
            </div>
            <button className="btn-delete" onClick={handleDeleteClick}>
                🗑️
            </button>
        </div>
    );
}

export default TaskItem;

