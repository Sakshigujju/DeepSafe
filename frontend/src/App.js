import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import './App.css';

const API_BASE_URL = window.location.hostname === 'localhost' && window.location.port === '3000'
  ? 'http://localhost:8000'
  : '/api';

// Protected Route Wrapper
const ProtectedRoute = ({ children, isAuthenticated }) => {
    const location = useLocation();
    if (!isAuthenticated) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }
    return children;
};

function Dashboard({ onLogout }) {
    const [selectedFile, setSelectedFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);
    const [mediaType, setMediaType] = useState('image');
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [results, setResults] = useState(null);
    const [error, setError] = useState(null);
    const [systemHealth, setSystemHealth] = useState(null);
    const [textInput, setTextInput] = useState('');

    useEffect(() => {
        fetch(`${API_BASE_URL}/health`)
            .then((res) => res.json())
            .then((data) => setSystemHealth(data))
            .catch((err) => console.error('Health check failed:', err));
    }, []);

    const handleFileChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            setSelectedFile(file);
            setResults(null);
            setError(null);
            const objectUrl = URL.createObjectURL(file);
            setPreviewUrl(objectUrl);
             setMediaType(file.type.startsWith('image/') ? 'image' : 'audio');
        }
    };

    const handleAnalyze = async () => {
    setIsAnalyzing(true);
    setError(null);
    setResults(null);

    try {
        let response;

        // ✅ CASE 1: TEXT INPUT (ONLY TEXT API)
        if (textInput && textInput.trim() !== '') {
            const formData = new FormData();
            formData.append("text", textInput);

            response = await fetch(`${API_BASE_URL}/detect`, {
                method: 'POST',
                body: formData,
            });

        }
        // ✅ CASE 2: FILE INPUT (ONLY FILE API)
        else {
            const formData = new FormData();
            formData.append('file', selectedFile);
            formData.append('media_type', mediaType);

            response = await fetch(`${API_BASE_URL}/detect`, {
                method: 'POST',
                body: formData,
            });
        }

        const data = await response.json();
        setResults(data);

    } catch (err) {
        setError('Analysis failed');
    } finally {
        setIsAnalyzing(false);
    }
};
    const renderHealthStatus = () => {
        if (!systemHealth) return <span className="text-secondary">Checking system...</span>;

        const status = systemHealth.overall_api_status || 'Unknown';
        const color = status === 'healthy' ? 'var(--success)' : 'var(--danger)';

        return (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: color,
                    boxShadow: `0 0 8px ${color}`
                }}></span>

                <span style={{
                    color: color,
                    fontWeight: 600,
                    fontSize: '0.875rem'
                }}>
                    {status.toUpperCase()}
                </span>
            </div>
        );
    };

    // ✅ FINAL RESULT UI (NO CHARTS, FULL DESIGN KEPT)
    const renderResults = () => {
        if (!results) return null;

        const isFake = results.is_likely_deepfake;
        const confidence = (results.deepfake_probability * 100).toFixed(1);
        const verdictColor = isFake ? 'var(--danger)' : 'var(--success)';
        const verdictText = isFake ? 'FAKE' : 'REAL';

        return (
            <div className="animate-fade-in" style={{ marginTop: '2rem' }}>

                {/* ✅ Verdict Card */}
                <div className="card" style={{
                    textAlign: 'center',
                    marginBottom: '2rem',
                    borderTop: `4px solid ${verdictColor}`
                }}>
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>
                        Analysis Verdict
                    </h2>

                    <div style={{
                        fontSize: '3rem',
                        fontWeight: '800',
                        color: verdictColor,
                        textShadow: `0 0 20px ${verdictColor}40`
                    }}>
                        {verdictText}
                    </div>

                    <p style={{
                        color: 'var(--text-secondary)',
                        fontSize: '1.1rem'
                    }}>
                        Confidence:{" "}
                        <strong style={{ color: 'var(--text-primary)' }}>
                            {confidence}%
                        </strong>
                    </p>
                </div>

                {/* ✅ Text-based Model Results (instead of charts) */}
                {results.model_results && (
                    <div className="card">
                        <h3 style={{
                            marginBottom: '1rem',
                            borderBottom: '1px solid rgba(255,255,255,0.1)',
                            paddingBottom: '0.5rem'
                        }}>
                            Individual Model Results
                        </h3>

                        {Object.entries(results.model_results).map(([model, res]) => (
                            <div key={model} style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                padding: '0.6rem 0',
                                borderBottom: '1px solid rgba(255,255,255,0.05)'
                            }}>
                                <span style={{ color: '#cbd5f5' }}>{model}</span>

                                <span style={{
                                    fontWeight: '600',
                                    color: res.class === 'fake'
                                        ? 'var(--danger)'
                                        : 'var(--success)'
                                }}>
                                    {res.class?.toUpperCase()}
                                </span>
                            </div>
                        ))}
                    </div>
                )}

            </div>
        );
    };

    return (
    <div className="App">

        {/* ✅ PROFESSIONAL HEADER */}
        <header style={{
            padding: '1.5rem 2rem',
            borderBottom: '1px solid rgba(255,255,255,0.05)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            background: 'rgba(15, 23, 42, 0.8)',
            backdropFilter: 'blur(10px)',
            position: 'sticky',
            top: 0
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{
                    width: '40px',
                    height: '40px',
                    background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 'bold'
                }}>DS</div>

                <h1 style={{ fontSize: '1.5rem', fontWeight: '700' }}>
                    DeepSafe
                </h1>
            </div>

            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                {renderHealthStatus()}
                <button className="btn btn-secondary" onClick={onLogout}>
                    Logout
                </button>
            </div>
        </header>

        {/* ✅ HERO SECTION */}
        <main style={{ padding: '2rem' }}>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <h2 style={{
                    fontSize: '2.5rem',
                    fontWeight: '800',
                    marginBottom: '1rem'
                }}>
                    Detect Deepfakes with Precision
                </h2>

                <p style={{
                    color: '#94a3b8',
                    fontSize: '1.1rem'
                }}>
                    Upload your media and analyze it using AI models
                </p>
            </div>

            {/* ✅ UPLOAD CARD */}
            <textarea
    placeholder="Paste text to analyze..."
    value={textInput}
    onChange={(e) => setTextInput(e.target.value)}
    style={{
        width: '100%',
        marginTop: '1rem',
        padding: '10px',
        borderRadius: '8px',
        border: '1px solid rgba(255,255,255,0.1)',
        background: '#1e293b',
        color: 'white'
    }}
/>
            <div style={{
                maxWidth: '700px',
                margin: '0 auto',
                padding: '2rem',
                border: '2px dashed rgba(255,255,255,0.1)',
                borderRadius: '16px',
                textAlign: 'center',
                background: 'rgba(30, 41, 59, 0.5)'
            }}>

                <input
                    type="file"
                    id="file-upload"
                    style={{ display: 'none' }}
                    onChange={handleFileChange}
                />

                <label htmlFor="file-upload" style={{ cursor: 'pointer' }}>
                    <div style={{
                        marginBottom: '1rem',
                        fontSize: '1.2rem',
                        fontWeight: '600'
                    }}>
                        {selectedFile ? selectedFile.name : 'Click to Upload File'}
                    </div>

                     <div style={{ color: '#94a3b8' }}>
                         Supported: Image / Audio
                     </div>
                </label>

                 {/* ✅ PREVIEW */}
                 {previewUrl && (
                     <div style={{ marginTop: '1.5rem' }}>
                         {mediaType === 'image' ? (
                             <img src={previewUrl} alt="preview" style={{ maxWidth: '100%', borderRadius: '10px' }} />
                         ) : (
                             <p>Audio preview not available</p>
                         )}
                     </div>
                 )}

                {/* ✅ BUTTON */}
                <button
                    onClick={handleAnalyze}
                    disabled={isAnalyzing}
                    style={{
                        marginTop: '1.5rem',
                        padding: '0.75rem 1.5rem',
                        background: '#3b82f6',
                        border: 'none',
                        borderRadius: '8px',
                        color: 'white',
                        fontWeight: '600',
                        cursor: 'pointer'
                    }}
                >
                    {isAnalyzing ? 'Processing...' : 'Analyze'}
                </button>

                {error && (
                    <p style={{ color: 'red', marginTop: '1rem' }}>
                        {error}
                    </p>
                )}
            </div>

            {/* ✅ RESULTS */}
            <div style={{ maxWidth: '700px', margin: '2rem auto' }}>
                {renderResults()}
            </div>
        </main>
    </div>
);
}

function App() {
    const [isAuthenticated, setIsAuthenticated] = useState(
        localStorage.getItem('token') !== null
    );

    const handleLogin = (token) => {
        localStorage.setItem('token', token);
        setIsAuthenticated(true);
    };

    const handleLogout = () => {
        localStorage.clear();
        setIsAuthenticated(false);
    };

    return (
        <Router>
            <Routes>
                <Route path="/login" element={<Login onLogin={handleLogin} />} />
                <Route path="/register" element={<Register onLogin={handleLogin} />} />
                <Route
                    path="/"
                    element={
                        <ProtectedRoute isAuthenticated={isAuthenticated}>
                            <Dashboard onLogout={handleLogout} />
                        </ProtectedRoute>
                    }
                />
            </Routes>
        </Router>
    );
}

export default App;