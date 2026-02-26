import './TaskStats.css';

function TaskStats({ tasks }) {
    // Tính toán từ props — không cần state riêng
    const total = tasks.length;
    const completed = tasks.filter(t => t.isCompleted).length;
    const pending = total - completed;
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

    return (
        <div className="stats-grid">
            <div className="stat-card">
                <span className="stat-number">{total}</span>
                <span className="stat-label">Tổng</span>
            </div>
            <div className="stat-card stat-completed">
                <span className="stat-number">{completed}</span>
                <span className="stat-label">Hoàn thành</span>
            </div>
            <div className="stat-card stat-pending">
                <span className="stat-number">{pending}</span>
                <span className="stat-label">Đang làm</span>
            </div>
            <div className="stat-card">
                <span className="stat-number">{completionRate}%</span>
                <span className="stat-label">Tỷ lệ</span>
            </div>
        </div>
    );
}

export default TaskStats;
