import './TaskFilter.css';

function TaskFilter({ filter, onFilterChange, searchQuery, onSearchChange }) {
    return (
        <div className="task-filter-container">
            <input
                type="text"
                placeholder="🔍 Tìm kiếm công việc..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="search-input"
            />
            <select
                value={filter}
                onChange={(e) => onFilterChange(e.target.value)}
                className="filter-select"
            >
                <option value="all">Tất cả</option>
                <option value="pending">Đang làm</option>
                <option value="completed">Hoàn thành</option>
            </select>
        </div>
    );
}

export default TaskFilter;
