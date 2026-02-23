import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { LogOut, User, BarChart3, Users } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAppContext();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="glass-card" style={{
            borderRadius: '0',
            borderLeft: 'none',
            borderRight: 'none',
            borderTop: 'none',
            padding: '0.75rem 2rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            position: 'sticky',
            top: 0,
            zIndex: 100
        }}>
            <Link to="/list" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ backgroundColor: 'var(--primary)', color: 'white', padding: '0.5rem', borderRadius: 'var(--radius-md)' }}>
                    <Users size={20} />
                </div>
                <span style={{ fontWeight: '700', fontSize: '1.25rem', letterSpacing: '-0.025em' }}>EmpDash</span>
            </Link>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <Link to="/stats" className="btn" style={{ color: 'var(--text-main)', border: '1px solid var(--border)' }}>
                    <BarChart3 size={18} />
                    <span>Stats & Map</span>
                </Link>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', paddingLeft: '1.5rem', borderLeft: '1px solid var(--border)' }}>
                    <div style={{ textAlign: 'right', display: 'none', md: 'block' }}>
                        <div style={{ fontSize: '0.875rem', fontWeight: '600' }}>{user?.username}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Administrator</div>
                    </div>
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--border)', display: 'flex', alignItems: 'center', justifyCenter: 'center' }}>
                        <User size={20} color="var(--text-muted)" style={{ margin: 'auto' }} />
                    </div>
                    <button onClick={handleLogout} className="btn" style={{ color: '#ef4444', padding: '0.5rem' }} title="Logout">
                        <LogOut size={20} />
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
