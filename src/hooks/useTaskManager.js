import { useState, useEffect } from 'react';
import { sampleTasks } from '../data/sampleTasks';


function useTaskManager() {
    // Khởi tạo state: Ưu tiên lấy từ localStorage nếu có, nếu không thì dùng sampleTasks
    const [tasks, setTasks] = useState(() => {
        const saved = localStorage.getItem('tasks');
        return saved ? JSON.parse(saved) : sampleTasks;
    });

    // 1. Chạy CHỈ 1 LẦN khi mount: Thông báo hệ thống đã sẵn sàng
    useEffect(() => {
        console.log('✅ Task Manager Hook Mounted!');
    }, []);

    // 2. Chạy khi `tasks` thay đổi: Lưu dữ liệu vào localStorage (Persistence)
    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
        console.log('💾 Tasks đã được đồng bộ vào LocalStorage');
    }, [tasks]);

    const addTask = (newTask) => {
        const taskWithId = { ...newTask, id: Date.now(), isCompleted: false };
        setTasks((prev) => [...prev, taskWithId]);
    };

    const deleteTask = (taskId) => {
        setTasks((prev) => prev.filter((task) => task.id !== taskId));
    };

    // Tại sao dùng functional update (prev =>): tránh closure stale state khi setState bất đồng bộ
    // react đưa vào hàng đợi update, có thể gộp nhiều update rồi mới rendering
    // setTasks([...tasks, task1]);
    // setTasks([...tasks, task2]); nhưng thực tế chỉ có thêm 1 task
    const toggleTaskCompletion = (taskId) => {
        setTasks((prev) =>
            prev.map((task) =>
                task.id === taskId
                    ? { ...task, isCompleted: !task.isCompleted }
                    : task
            )
        );
    };

    return { tasks, addTask, deleteTask, toggleTaskCompletion };
}

export default useTaskManager;
