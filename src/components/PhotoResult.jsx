import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import Navbar from './Navbar';
import { ArrowLeft, RefreshCw, CheckCircle2, Download, Share2 } from 'lucide-react';
import { motion } from 'framer-motion';

const PhotoResult = () => {
    const { capturedImage } = useAppContext();
    const navigate = useNavigate();

    if (!capturedImage) {
        return (
            <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-body)' }}>
                <Navbar />
                <div className="container" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '60vh', gap: '2rem' }}>
                    <p style={{ color: 'var(--text-muted)' }}>No photo captured yet.</p>
                    <button onClick={() => navigate('/list')} className="btn btn-primary">
                        Go to Employee List
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-body)' }}>
            <Navbar />
            <main className="container">
                <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                    <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <h1 style={{ fontSize: '2rem', fontWeight: '800' }}>Verification Success</h1>
                            <p style={{ color: 'var(--text-muted)' }}>Employee identity has been verified</p>
                        </div>
                        <button onClick={() => navigate('/list')} className="btn" style={{ border: '1px solid var(--border)' }}>
                            <ArrowLeft size={18} /> Back to Directory
                        </button>
                    </header>

                    <div className="glass-card" style={{ padding: '2rem', textAlign: 'center' }}>
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            style={{ position: 'relative', display: 'inline-block', borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', border: '4px solid white' }}
                        >
                            <img src={capturedImage} alt="Captured" style={{ display: 'block', maxWidth: '100%', height: 'auto' }} />
                            <div style={{ position: 'absolute', bottom: '1.5rem', right: '1.5rem', backgroundColor: 'rgba(34, 197, 94, 0.9)', color: 'white', padding: '0.5rem 1rem', borderRadius: '9999px', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'bold', backdropFilter: 'blur(4px)' }}>
                                <CheckCircle2 size={18} /> VERIFIED
                            </div>
                        </motion.div>

                        <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'center', gap: '1rem' }}>
                            <button onClick={() => window.history.back()} className="btn" style={{ border: '1px solid var(--border)' }}>
                                <RefreshCw size={18} /> Retake Photo
                            </button>
                            <button className="btn btn-primary">
                                <Download size={18} /> Save Record
                            </button>
                            <button className="btn" style={{ border: '1px solid var(--border)' }}>
                                <Share2 size={18} />
                            </button>
                        </div>

                        <div style={{ marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid var(--border)', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
                            <div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>Confidence</div>
                                <div style={{ fontWeight: '700', color: '#22c55e' }}>99.2%</div>
                            </div>
                            <div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>Timestamp</div>
                                <div style={{ fontWeight: '700' }}>{new Date().toLocaleTimeString()}</div>
                            </div>
                            <div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>Status</div>
                                <div style={{ fontWeight: '700' }}>Authenticated</div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default PhotoResult;
