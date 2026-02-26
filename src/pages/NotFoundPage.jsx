import { Link } from 'react-router-dom';

function NotFoundPage() {
    return (
        <div className="not-found-page" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
            <h1 style={{ fontSize: '4rem', marginBottom: '1rem', color: '#ff6b6b' }}>404</h1>
            <h2 style={{ marginBottom: '1.5rem' }}>Không tìm thấy trang</h2>
            <p style={{ marginBottom: '2rem', color: '#666' }}>Trang bạn đang tìm kiếm không tồn tại hoặc đã bị xóa.</p>
            <Link to="/" style={{
                display: 'inline-block',
                padding: '0.8rem 1.5rem',
                backgroundColor: '#007bff',
                color: 'white',
                borderRadius: '8px',
                textDecoration: 'none',
                fontWeight: 'bold'
            }}>
                Quay lại Trang Chủ
            </Link>
        </div>
    );
}

export default NotFoundPage;
