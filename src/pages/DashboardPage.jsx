import TaskStats from '../components/TaskStats/TaskStats';

function DashboardPage({ tasks }) {
    return (
        <div className="dashboard-page">
            <h2 style={{ marginBottom: '1.5rem', borderBottom: '2px solid #eee', paddingBottom: '0.5rem' }}>Bảng Điều Khiển</h2>
            <TaskStats tasks={tasks} />
        </div>
    );
}

export default DashboardPage;
