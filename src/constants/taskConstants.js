// Tại sao tách constant riêng: tránh hardcode rải rác, dễ mở rộng khi thêm priority/category mới
export const PRIORITY_OPTIONS = [
    { value: 'high', label: 'Cao' },
    { value: 'medium', label: 'Trung bình' },
    { value: 'low', label: 'Thấp' },
];

export const DEFAULT_TASK_FORM = {
    title: '',
    description: '',
    priority: 'medium',
    category: '',
};
