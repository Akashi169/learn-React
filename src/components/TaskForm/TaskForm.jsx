import { useState } from 'react';
import { PRIORITY_OPTIONS, DEFAULT_TASK_FORM } from '../../constants/taskConstants';
import './TaskForm.css';

function TaskForm({ onAdd }) {
    const [formData, setFormData] = useState(DEFAULT_TASK_FORM);
    // Tại sao dùng state errors riêng: theo dõi lỗi của từng field độc lập
    const [errors, setErrors] = useState({});

    const handleFieldChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));

        // Tại sao lại xóa lỗi ngay khi gõ: cải thiện UX, người dùng biết lỗi đã được xử lý khi họ nhập vào
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: null }));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Validation logic
        const newErrors = {};
        if (!formData.title.trim()) newErrors.title = 'Vui lòng nhập tiêu đề công việc';
        if (!formData.description.trim()) newErrors.description = 'Vui lòng nhập nội dung chi tiết';

        // Early return: Nếu có lỗi thì dừng lại không thực hiện onAdd
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        onAdd({
            ...formData,
            createdAt: new Date().toISOString().split('T')[0],
        });

        setFormData(DEFAULT_TASK_FORM);
        setErrors({});
    };

    return (
        <div className="task-form-container">
            <h2 className="form-title">➕ Tạo Công Việc Mới</h2>
            <form className="task-form" onSubmit={handleSubmit}>

                <div className="form-group">
                    <input
                        type="text"
                        name="title"
                        placeholder="Tiêu đề công việc..."
                        value={formData.title}
                        onChange={handleFieldChange}
                        className={`form-input ${errors.title ? 'error' : ''}`}
                    />
                    {errors.title && <span className="error-message">{errors.title}</span>}
                </div>

                <div className="form-group">
                    <textarea
                        name="description"
                        placeholder="Mô tả chi tiết..."
                        value={formData.description}
                        onChange={handleFieldChange}
                        className={`form-textarea ${errors.description ? 'error' : ''}`}
                    />
                    {errors.description && <span className="error-message">{errors.description}</span>}
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="priority-select">Mức độ ưu tiên</label>
                        <select
                            id="priority-select"
                            name="priority"
                            value={formData.priority}
                            onChange={handleFieldChange}
                            className="form-select"
                        >
                            {PRIORITY_OPTIONS.map((option) => (
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="category-input">Danh mục</label>
                        <input
                            id="category-input"
                            type="text"
                            name="category"
                            placeholder="VD: Học tập, Cá nhân..."
                            value={formData.category}
                            onChange={handleFieldChange}
                            className="form-input"
                        />
                    </div>
                </div>

                <button type="submit" className="btn-submit">
                    Thêm công việc
                </button>
            </form>
        </div>
    );
}

export default TaskForm;
