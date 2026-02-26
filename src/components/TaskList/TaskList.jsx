import TaskItem from '../TaskItem/TaskItem';

function TaskList({ tasks, onDelete, onToggle }) {
    if (tasks.length === 0) {
        return (
            <div className="empty-state">
                <p>🎉 Không có task nào. Thêm task mới!</p>
            </div>
        );
    }

    return (
        <div className="task-list">
            {tasks.map((task) => (
                <TaskItem
                    key={task.id}
                    task={task}
                    onDelete={onDelete}
                    onToggle={onToggle}
                />
            ))}
        </div>
    );
}

export default TaskList;


