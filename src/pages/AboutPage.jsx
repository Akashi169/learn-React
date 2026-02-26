function AboutPage() {
    return (
        <div className="about-page">
            <h2 style={{ marginBottom: '1.5rem', borderBottom: '2px solid #eee', paddingBottom: '0.5rem' }}>Về Ứng Dụng TaskFlow</h2>
            <p style={{ marginBottom: '1rem' }}>Đây là ứng dụng quản lý công việc được xây dựng trong quá trình học React. Các tính năng bao gồm:</p>
            <ul style={{ paddingLeft: '2rem', marginBottom: '2rem' }}>
                <li>Thêm mới công việc với các thông tin chi tiết</li>
                <li>Theo dõi trạng thái: Đang làm, Hoàn thành</li>
                <li>Lọc, tìm kiếm các công việc một cách dễ dàng</li>
                <li>Bảng thống kê tỷ lệ hoàn thành theo thời gian thực</li>
            </ul>
            <p style={{ color: '#888', fontStyle: 'italic' }}>Phiên bản: 1.0.0</p>
        </div>
    );
}

export default AboutPage;
