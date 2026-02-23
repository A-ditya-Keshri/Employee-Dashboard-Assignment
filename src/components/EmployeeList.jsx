import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import Navbar from './Navbar';
import { Search, ChevronRight, Briefcase, MapPin, DollarSign } from 'lucide-react';
import { motion } from 'framer-motion';

const EmployeeList = () => {
    const { employees, fetchEmployees, loading, error } = useAppContext();
    const navigate = useNavigate();

    useEffect(() => {
        fetchEmployees();
    }, []);

    if (loading && employees.length === 0) {
        return (
            <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-body)', display: 'flex', flexDirection: 'column' }}>
                <Navbar />
                <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <div style={{ textAlign: 'center' }}>
                        <div style={{ width: '40px', height: '40px', border: '4px solid var(--border)', borderTopColor: 'var(--primary)', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto 1rem' }}></div>
                        <p style={{ fontWeight: '500', color: 'var(--text-muted)' }}>Loading Employee Data...</p>
                        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
                    </div>
                </div>
            </div>
        );
    }

    if (!loading && employees.length === 0 && !error) {
        return (
            <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-body)', display: 'flex', flexDirection: 'column' }}>
                <Navbar />
                <div className="container" style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '4rem 2rem' }}>
                    <div className="glass-card" style={{ textAlign: 'center', maxWidth: '400px' }}>
                        <h2 style={{ marginBottom: '1rem' }}>No Data Found</h2>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>The employee directory is currently empty or could not be loaded.</p>
                        <button onClick={() => fetchEmployees()} className="btn btn-primary">
                            Retry Fetch
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-body)' }}>
            <Navbar />
            <main className="container">
                <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                    <div>
                        <h1 style={{ fontSize: '2rem', fontWeight: '800' }}>Employees</h1>
                        <p style={{ color: 'var(--text-muted)' }}>Manage and view employee directory</p>
                    </div>
                    <div style={{ position: 'relative', width: '300px' }}>
                        <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                        <input type="text" className="input-field" placeholder="Search employees..." style={{ paddingLeft: '2.5rem' }} />
                    </div>
                </header>

                {error && (
                    <div className="glass-card" style={{ border: '1px solid #ef4444', color: '#ef4444', backgroundColor: 'rgba(239, 68, 68, 0.05)', marginBottom: '2rem', textAlign: 'center' }}>
                        <p style={{ fontWeight: '600', marginBottom: '0.5rem' }}>Error Loading Data</p>
                        <p style={{ fontSize: '0.875rem' }}>{error}</p>
                        <button onClick={() => fetchEmployees()} className="btn btn-primary" style={{ marginTop: '1rem', backgroundColor: '#ef4444' }}>
                            Try Again
                        </button>
                    </div>
                )}

                <div className="grid grid-cols-1 grid-cols-2 grid-cols-3">
                    {employees.map((emp, index) => (
                        <motion.div
                            key={emp.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className="glass-card"
                            onClick={() => navigate(`/employee/${emp.id}`)}
                            style={{ padding: '1.5rem', cursor: 'pointer', transition: 'transform 0.2s', position: 'relative', overflow: 'hidden' }}
                            whileHover={{ scale: 1.02 }}
                        >
                            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                                <div style={{ width: '48px', height: '48px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem', fontSize: '1.25rem', fontWeight: 'bold' }}>
                                    {emp.employee_name ? emp.employee_name.charAt(0) : '?'}
                                </div>
                                <div className="badge badge-info">ID: {emp.id}</div>
                            </div>

                            <h3 style={{ fontSize: '1.125rem', fontWeight: '700', marginBottom: '0.25rem' }}>{emp.employee_name || 'Unknown Employee'}</h3>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', marginBottom: '0.75rem', fontSize: '0.875rem' }}>
                                <Briefcase size={14} />
                                <span>{emp.employee_designation}</span>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', borderTop: '1px solid var(--border)', paddingTop: '1rem', marginTop: '0.5rem' }}>
                                <div style={{ display: 'flex', flexDirection: 'column' }}>
                                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                        <MapPin size={12} /> City
                                    </span>
                                    <span style={{ fontWeight: '600', fontSize: '0.875rem' }}>{emp.employee_city}</span>
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column' }}>
                                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                        <DollarSign size={12} /> Salary
                                    </span>
                                    <span style={{ fontWeight: '600', fontSize: '0.875rem' }}>{emp.employee_salary}</span>
                                </div>
                            </div>

                            <div style={{ position: 'absolute', right: '1.5rem', bottom: '1.5rem', color: 'var(--primary)' }}>
                                <ChevronRight size={20} />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </main>
        </div>
    );
};

export default EmployeeList;
