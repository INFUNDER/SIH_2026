import { useState, useEffect } from 'react';
import { Activity, UploadCloud, User, FileText, ChevronRight, CheckCircle, AlertTriangle, Activity as Pulse, Zap } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Mock Data for charts
const acousticData = [
  { time: '0ms', freq: 120 }, { time: '50ms', freq: 130 }, 
  { time: '100ms', freq: 450 }, { time: '150ms', freq: 680 }, // Spikes
  { time: '200ms', freq: 110 }, { time: '250ms', freq: 125 }
];

const forceData = [
  { phase: 'Heel Strike', left: 450, right: 320 },
  { phase: 'Mid Stance', left: 500, right: 380 },
  { phase: 'Toe Off', left: 420, right: 300 }
];

export default function App() {
  const [step, setStep] = useState(1);
  const [patientData, setPatientData] = useState({
    name: '', age: '', gender: '', symptoms: ''
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);

  const handlePatientSubmit = (e) => {
    e.preventDefault();
    setStep(2);
  };

  const handleUpload = () => {
    setIsProcessing(true);
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 2;
      setProgress(currentProgress);
      if (currentProgress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setIsProcessing(false);
          setStep(3);
        }, 500);
      }
    }, 50);
  };

  return (
    <div className="app-wrapper">
      <header className="app-header">
        <div className="container flex items-center justify-between">
          <div className="logo-text">
            <Activity color="#4ade80" size={28} />
            OrthoEdge AI
          </div>
          <nav>
            <span className="badge badge-healthy">NER Rural Clinics</span>
          </nav>
        </div>
      </header>

      <main className="container mt-8 mb-8">
        
        {/* STEP 1: Patient Details */}
        {step === 1 && (
          <div className="glass-panel animate-fade-in" style={{ maxWidth: '600px', margin: '0 auto', padding: '2rem' }}>
            <div className="flex items-center gap-4 mb-6">
              <div style={{ background: 'rgba(74, 222, 128, 0.1)', padding: '1rem', borderRadius: '50%' }}>
                <User size={32} color="var(--primary)" />
              </div>
              <div>
                <h2>Patient Intake</h2>
                <p>Register new patient for OA screening</p>
              </div>
            </div>

            <form onSubmit={handlePatientSubmit}>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input required type="text" className="form-input" placeholder="e.g. Rahul Sharma" 
                  value={patientData.name} onChange={e => setPatientData({...patientData, name: e.target.value})} />
              </div>
              
              <div className="grid grid-cols-2">
                <div className="form-group">
                  <label className="form-label">Age</label>
                  <input required type="number" className="form-input" placeholder="Years" 
                    value={patientData.age} onChange={e => setPatientData({...patientData, age: e.target.value})} />
                </div>
                <div className="form-group">
                  <label className="form-label">Gender</label>
                  <select required className="form-input" value={patientData.gender} onChange={e => setPatientData({...patientData, gender: e.target.value})}>
                    <option value="">Select...</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Primary Symptoms / History</label>
                <textarea required className="form-input" rows="3" placeholder="Describe joint pain, stiffness, etc."
                  value={patientData.symptoms} onChange={e => setPatientData({...patientData, symptoms: e.target.value})}></textarea>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                Next Step: Upload Scan <ChevronRight size={18} />
              </button>
            </form>
          </div>
        )}

        {/* STEP 2: Upload Data */}
        {step === 2 && !isProcessing && (
          <div className="glass-panel animate-fade-in delay-100" style={{ maxWidth: '700px', margin: '0 auto', padding: '2rem', textAlign: 'center' }}>
            <h2>Upload Diagnostics</h2>
            <p className="mb-8">Upload X-Ray Scans or ESP32 Wearable Sleeve Logs</p>

            <div 
              style={{ border: '2px dashed var(--border)', padding: '4rem 2rem', borderRadius: 'var(--radius-lg)', cursor: 'pointer', background: 'rgba(0,0,0,0.2)' }}
              onClick={handleUpload}
              className="hover:border-primary transition-all"
            >
              <UploadCloud size={64} color="var(--primary)" style={{ margin: '0 auto 1rem auto' }} />
              <h3>Drag & Drop Files Here</h3>
              <p>Supports .DCM (X-Ray), .CSV (Sensor Logs)</p>
              
              <div className="mt-4 flex justify-center gap-4">
                <button className="btn btn-secondary" onClick={(e) => { e.stopPropagation(); handleUpload(); }}>Browse Files</button>
              </div>
            </div>
          </div>
        )}

        {/* PROCESSING STATE */}
        {isProcessing && (
          <div className="glass-panel animate-fade-in" style={{ maxWidth: '600px', margin: '4rem auto', padding: '3rem', textAlign: 'center' }}>
            <div className="animate-pulse-glow" style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(74, 222, 128, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2rem auto' }}>
              <Zap size={40} color="var(--primary)" />
            </div>
            <h3>Running Edge ML Models</h3>
            <p className="mb-6">Analyzing micro-crepitus and gait asymmetry...</p>
            
            <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
              <div style={{ width: `${progress}%`, height: '100%', background: 'linear-gradient(90deg, var(--secondary), var(--primary))', transition: 'width 0.1s ease' }}></div>
            </div>
            <p className="mt-2" style={{ fontSize: '0.85rem' }}>{progress}% Complete</p>
          </div>
        )}

        {/* STEP 3: Results Dashboard */}
        {step === 3 && (
          <div className="animate-fade-in delay-200">
            <div className="flex justify-between items-center mb-6">
              <h2>Diagnostic Report</h2>
              <button className="btn btn-secondary" onClick={() => setStep(1)}>New Patient</button>
            </div>

            <div className="grid grid-cols-3">
              {/* Patient Info Summary */}
              <div className="glass-panel" style={{ padding: '1.5rem' }}>
                <div className="flex items-center gap-3 mb-4">
                  <User size={24} color="var(--primary)" />
                  <h3 style={{ margin: 0 }}>{patientData.name || 'Rahul Sharma'}</h3>
                </div>
                <div style={{ borderBottom: '1px solid var(--border)', paddingBottom: '1rem', marginBottom: '1rem' }}>
                  <p><strong>Age:</strong> {patientData.age || '55'} • <strong>Gender:</strong> {patientData.gender || 'Male'}</p>
                  <p><strong>Symptoms:</strong> {patientData.symptoms || 'Knee pain when walking'}</p>
                </div>
                <div>
                  <h4 className="mb-2">AI Diagnosis</h4>
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle color="var(--warning)" />
                    <span style={{ fontSize: '1.25rem', color: 'var(--warning)', fontWeight: 600 }}>Early-Stage OA (Grade 2)</span>
                  </div>
                  <p style={{ fontSize: '0.9rem' }}>Micro-compensations detected in gait. Acoustic friction high.</p>
                </div>
              </div>

              {/* Acoustic Analysis */}
              <div className="glass-panel" style={{ padding: '1.5rem', gridColumn: 'span 2' }}>
                <div className="flex justify-between mb-4">
                  <h3 className="flex items-center gap-2"><Pulse size={20}/> Acoustic Friction Spikes (VAG)</h3>
                  <span className="badge badge-warning">Abnormal</span>
                </div>
                <div style={{ height: '200px', width: '100%' }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={acousticData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                      <XAxis dataKey="time" stroke="var(--text-muted)" />
                      <YAxis stroke="var(--text-muted)" />
                      <Tooltip contentStyle={{ background: 'var(--bg-panel)', border: '1px solid var(--border)' }} />
                      <Line type="monotone" dataKey="freq" stroke="var(--primary)" strokeWidth={3} dot={{ r: 4, fill: 'var(--primary)' }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <p className="mt-4" style={{ fontSize: '0.85rem' }}>High-frequency energy spikes detected at 100-150ms bend angle. Indicates cartilage fraying.</p>
              </div>

              {/* Force Distribution */}
              <div className="glass-panel" style={{ padding: '1.5rem', gridColumn: 'span 2' }}>
                <div className="flex justify-between mb-4">
                  <h3 className="flex items-center gap-2"><Activity size={20}/> Ground Force Asymmetry</h3>
                  <span className="badge badge-warning"> &gt;10% Variance</span>
                </div>
                <div style={{ height: '200px', width: '100%' }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={forceData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                      <XAxis dataKey="phase" stroke="var(--text-muted)" />
                      <YAxis stroke="var(--text-muted)" />
                      <Tooltip contentStyle={{ background: 'var(--bg-panel)', border: '1px solid var(--border)' }} />
                      <Line type="monotone" dataKey="left" stroke="var(--primary)" strokeWidth={2} name="Left Leg (N)" />
                      <Line type="monotone" dataKey="right" stroke="var(--danger)" strokeWidth={2} name="Right Leg (N)" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <p className="mt-4" style={{ fontSize: '0.85rem' }}>Instinctive weight shifting detected. Patient is guarding the right knee during heel strike.</p>
              </div>

              {/* Recommendations */}
              <div className="glass-panel" style={{ padding: '1.5rem' }}>
                <h3 className="flex items-center gap-2 mb-4"><FileText size={20}/> Action Plan</h3>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <li className="flex items-start gap-3">
                    <CheckCircle size={20} color="var(--primary)" style={{ flexShrink: 0 }} />
                    <span style={{ fontSize: '0.9rem' }}>Targeted quadricep strengthening exercises</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle size={20} color="var(--primary)" style={{ flexShrink: 0 }} />
                    <span style={{ fontSize: '0.9rem' }}>Prescribe low-cost custom shoe wedges</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle size={20} color="var(--primary)" style={{ flexShrink: 0 }} />
                    <span style={{ fontSize: '0.9rem' }}>Avoid advanced surgery via early rural intervention</span>
                  </li>
                </ul>
                <button className="btn btn-primary mt-6" style={{ width: '100%' }}>Print Local Report</button>
              </div>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}
