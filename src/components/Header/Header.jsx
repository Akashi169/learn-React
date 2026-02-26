import { NavLink } from 'react-router-dom';
import './Header.css';

function Header({ taskCount }) {
    return (
        <header className="header">
            <div className="header-brand">
                <span className="header-logo">✅</span>
                <h1 className="header-title">TaskFlow ({taskCount})</h1>
            </div>
            <nav className="header-nav">
                <NavLink to="/">Home</NavLink>
                <NavLink to="/dashboard">Dashboard</NavLink>
                <NavLink to="/about">About</NavLink>
            </nav>
        </header>
    );
}

export default Header;

// function Header({ taskCount }) {
//     return (
//         <header className="header">
//             <div className="header-brand">
//                 <span className="header-logo">✅</span>
//                 <h1 className="header-title">TaskFlow ({taskCount})</h1>
//             </div>
//             <nav className="header-nav">
//                 <a href="/">Home</a>
//                 <a href="/dashboard">Dashboard</a>
//             </nav>
//         </header>
//     );
// }

// export default Header;