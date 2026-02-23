import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import Navbar from './Navbar';
import { ArrowLeft, BarChart3, Map as MapIcon, TrendingUp, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icons in Leaflet with React
import L from 'leaflet';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

const DashboardCharts = () => {
    const { employees } = useAppContext();
    const navigate = useNavigate();

    // Data for Bar Graph: First 10 employees
    const chartData = useMemo(() => {
        return employees.slice(0, 10).map(emp => ({
            name: (emp.employee_name || '??').split(' ')[0], // First name for better label fitting
            salary: parseInt((emp.employee_salary || '0').replace(/[^0-9.-]+/g, "")),
            fullName: emp.employee_name || 'Unknown'
        }));
    }, [employees]);

    // Mock locations for Map (since API doesn't provide them)
    const mapMarkers = useMemo(() => {
        const centers = [
            { city: 'New York', lat: 40.7128, lng: -74.0060 },
            { city: 'San Francisco', lat: 37.7749, lng: -122.4194 },
            { city: 'London', lat: 51.5074, lng: -0.1278 },
            { city: 'Tokyo', lat: 35.6762, lng: 139.6503 },
            { city: 'Mumbai', lat: 19.0760, lng: 72.8777 }
        ];

        return employees.slice(0, 15).map((emp, i) => ({
            ...emp,
            position: [
                centers[i % centers.length].lat + (Math.random() - 0.5) * 0.1,
                centers[i % centers.length].lng + (Math.random() - 0.5) * 0.1
            ],
            city: centers[i % centers.length].city
        }));
    }, [employees]);

    const COLORS = ['#6366f1', '#8b5cf6', '#a855f7', '#d946ef', '#ec4899', '#f43f5e'];

    return (
        <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-body)' }}>
            <Navbar />
            <main className="container">
                <header style={{ marginBottom: '2rem' }}>
                    <button onClick={() => navigate('/list')} className="btn" style={{ marginBottom: '1rem', paddingLeft: '0' }}>
                        <ArrowLeft size={18} /> Back to Directory
                    </button>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ backgroundColor: 'var(--primary)', color: 'white', padding: '0.75rem', borderRadius: 'var(--radius-md)' }}>
                            <TrendingUp size={24} />
                        </div>
                        <div>
                            <h1 style={{ fontSize: '2rem', fontWeight: '800' }}>Organization Insights</h1>
                            <p style={{ color: 'var(--text-muted)' }}>Visual breakdown of personnel and compensation</p>
                        </div>
                    </div>
                </header>

                <div className="grid grid-cols-1" style={{ gap: '2rem' }}>
                    {/* Salary Analysis */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="glass-card"
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2.5rem' }}>
                            <BarChart3 size={20} color="var(--primary)" />
                            <h2 style={{ fontSize: '1.25rem', fontWeight: '700' }}>Compensation Analysis (First 10)</h2>
                        </div>

                        <div style={{ height: '400px', width: '100%' }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                                    <XAxis
                                        dataKey="name"
                                        angle={-45}
                                        textAnchor="end"
                                        interval={0}
                                        stroke="var(--text-muted)"
                                        fontSize={12}
                                    />
                                    <YAxis stroke="var(--text-muted)" fontSize={12} tickFormatter={(value) => `$${value / 1000}k`} />
                                    <Tooltip
                                        cursor={{ fill: 'rgba(99, 102, 241, 0.05)' }}
                                        contentStyle={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)' }}
                                        formatter={(value) => [`$${value.toLocaleString()}`, 'Salary']}
                                    />
                                    <Bar dataKey="salary" radius={[4, 4, 0, 0]}>
                                        {chartData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div>

                    {/* Location Map */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="glass-card"
                        style={{ padding: '0', overflow: 'hidden' }}
                    >
                        <div style={{ padding: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <MapIcon size={20} color="var(--primary)" />
                            <h2 style={{ fontSize: '1.25rem', fontWeight: '700' }}>Talent Distribution Map</h2>
                        </div>

                        <div style={{ height: '500px', width: '100%', borderTop: '1px solid var(--border)' }}>
                            <MapContainer center={[20, 0]} zoom={2} style={{ height: '100%', width: '100%' }} scrollWheelZoom={false}>
                                <TileLayer
                                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                />
                                {mapMarkers.map((marker) => (
                                    <Marker key={marker.id} position={marker.position}>
                                        <Popup>
                                            <div style={{ padding: '0.5rem' }}>
                                                <div style={{ fontWeight: 'bold', fontSize: '1rem', marginBottom: '0.25rem' }}>{marker.employee_name}</div>
                                                <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Senior Executive • {marker.city}</div>
                                                <div style={{ fontWeight: '600', color: 'var(--primary)' }}>{marker.employee_salary}</div>
                                                <button
                                                    onClick={() => navigate(`/employee/${marker.id}`)}
                                                    style={{ marginTop: '0.75rem', width: '100%', padding: '0.4rem', borderRadius: '4px', border: '1px solid var(--primary)', background: 'none', color: 'var(--primary)', cursor: 'pointer', fontSize: '0.75rem' }}
                                                >
                                                    View Profile
                                                </button>
                                            </div>
                                        </Popup>
                                    </Marker>
                                ))}
                            </MapContainer>
                        </div>
                    </motion.div>

                    <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                        <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <div style={{ backgroundColor: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary)', padding: '0.75rem', borderRadius: 'var(--radius-md)' }}><Users size={20} /></div>
                            <div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Total Headcount</div>
                                <div style={{ fontSize: '1.25rem', fontWeight: '700' }}>{employees.length}</div>
                            </div>
                        </div>
                        {/* Add more metric cards if needed */}
                    </section>
                </div>
            </main>
        </div>
    );
};

export default DashboardCharts;
