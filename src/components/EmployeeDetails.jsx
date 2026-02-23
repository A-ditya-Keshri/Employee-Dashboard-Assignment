import React, { useRef, useState, useCallback, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Webcam from 'react-webcam';
import { useAppContext } from '../context/AppContext';
import Navbar from './Navbar';
import { Camera, ArrowLeft, User, Mail, DollarSign, Calendar, MapPin, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const EmployeeDetails = () => {
    const { id } = useParams();
    const { employees, fetchEmployees, setCapturedImage } = useAppContext();
    const navigate = useNavigate();
    const webcamRef = useRef(null);
    const [employee, setEmployee] = useState(null);

    useEffect(() => {
        if (employees.length === 0) {
            fetchEmployees();
        }
    }, []); // Fetch if empty on mount

    useEffect(() => {
        const found = employees.find(e => e.id === String(id));
        if (found) {
            setEmployee(found);
        }
    }, [id, employees]);

    const capture = useCallback(() => {
        if (webcamRef.current) {
            const imageSrc = webcamRef.current.getScreenshot();
            if (imageSrc) {
                setCapturedImage(imageSrc);
                navigate('/photo-result');
            }
        }
    }, [webcamRef, navigate, setCapturedImage]);

    if (!employee) {
        return (
            <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-body)' }}>
                <Navbar />
                <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
                    <div>Loading employee details...</div>
                </div>
            </div>
        );
    }

    const videoConstraints = {
        width: 1280,
        height: 720,
        facingMode: "user"
    };

    return (
        <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-body)' }}>
            <Navbar />
            <main className="container">
                <button onClick={() => navigate('/list')} className="btn" style={{ marginBottom: '1.5rem', paddingLeft: '0' }}>
                    <ArrowLeft size={18} /> Back to List
                </button>

                <div className="grid grid-cols-1 grid-cols-2" style={{ gap: '2rem' }}>
                    {/* Left: Info Card */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="glass-card"
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
                            <div style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', fontWeight: 'bold' }}>
                                {employee.employee_name ? employee.employee_name.charAt(0) : '?'}
                            </div>
                            <div>
                                <h1 style={{ fontSize: '1.75rem', fontWeight: '800' }}>{employee.employee_name || 'Unknown'}</h1>
                                <div style={{ color: 'var(--primary)', fontWeight: '600', fontSize: '1rem' }}>{employee.employee_designation}</div>
                                <span className="badge badge-info" style={{ marginTop: '0.5rem' }}>Employee ID: {employee.id || 'N/A'}</span>
                            </div>
                        </div>

                        <div style={{ display: 'grid', gap: '1.5rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <div style={{ color: 'var(--primary)' }}><DollarSign size={20} /></div>
                                <div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Annual Salary</div>
                                    <div style={{ fontWeight: '600' }}>{employee.employee_salary || '$0'}</div>
                                </div>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <div style={{ color: 'var(--primary)' }}><Calendar size={20} /></div>
                                <div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Age</div>
                                    <div style={{ fontWeight: '600' }}>{employee.employee_age || '??'} Years</div>
                                </div>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <div style={{ color: 'var(--primary)' }}><MapPin size={20} /></div>
                                <div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Office Location</div>
                                    <div style={{ fontWeight: '600' }}>{employee.employee_city}</div>
                                </div>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <div style={{ color: 'var(--primary)' }}><Calendar size={20} /></div>
                                <div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Joined Date</div>
                                    <div style={{ fontWeight: '600' }}>{employee.employee_join_date}</div>
                                </div>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <div style={{ color: 'var(--primary)' }}><User size={20} /></div>
                                <div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Internal Extension</div>
                                    <div style={{ fontWeight: '600' }}>#{employee.employee_extension}</div>
                                </div>
                            </div>
                        </div>

                        <div style={{ marginTop: '2.5rem', padding: '1.5rem', backgroundColor: 'rgba(99, 102, 241, 0.05)', borderRadius: 'var(--radius-md)', border: '1px dashed var(--primary)' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>
                                <CheckCircle size={18} />
                                <span style={{ fontWeight: '700' }}>Verification Required</span>
                            </div>
                            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                                Please capture a live photo of the employee to complete the identity verification process.
                            </p>
                        </div>
                    </motion.div>

                    {/* Right: Camera Card */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="glass-card"
                        style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
                    >
                        <div style={{ position: 'relative', borderRadius: 'var(--radius-md)', overflow: 'hidden', backgroundColor: '#000', aspectRatio: '16/9', display: 'flex' }}>
                            <Webcam
                                audio={false}
                                ref={webcamRef}
                                screenshotFormat="image/jpeg"
                                videoConstraints={videoConstraints}
                                style={{ width: '100%', height: 'auto' }}
                            />
                            <div style={{ position: 'absolute', top: '1rem', right: '1rem' }}>
                                <div style={{ padding: '0.25rem 0.5rem', backgroundColor: 'rgba(239, 68, 68, 0.8)', color: 'white', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 'bold' }}>LIVE</div>
                            </div>
                        </div>

                        <div style={{ textAlign: 'center' }}>
                            <button
                                onClick={capture}
                                className="btn btn-primary"
                                style={{ width: '100%', padding: '1rem', fontSize: '1.125rem' }}
                            >
                                <Camera size={24} /> Capture Verification Photo
                            </button>
                            <p style={{ marginTop: '0.75rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                                Your data is securely processed
                            </p>
                        </div>
                    </motion.div>
                </div>
            </main>
        </div>
    );
};

export default EmployeeDetails;
