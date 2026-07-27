import { useEffect, useState, useRef } from 'react';
import axios from 'axios';

function App() {
  const [complaints, setComplaints] = useState([]);
  const [form, setForm] = useState({
    complaint_source: '',
    customer_name: '',
    product_name: '',
    product_strength: '',
    batch_lot_number: '',
    manufacturing_date: '',
    expiry_date: '',
    quantity_affected: '',
    complaint_type: '',
    complaint_date: '',
    detailed_description: '',
    initial_severity: '',
    priority: ''
  });

  useEffect(() => {
    axios.get('http://localhost:8000/api/complaints/').then((response) => setComplaints(response.data)).catch(() => {});
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleAnalyze = async () => {
    try {
      const response = await axios.post('http://localhost:8000/api/ai/analyze', { text: form.detailed_description });
      // If backend returns extracted complaint, merge into form
      if (response.data && response.data.complaint) setComplaints((prev) => [response.data.complaint, ...prev]);
    } catch (e) {
      console.error(e);
    }
  };

  const fileInputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const handleFileChange = async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    await uploadFile(file);
  };

  const uploadFile = async (file) => {
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const resp = await axios.post('http://localhost:8000/api/ai/upload', fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress: (progressEvent) => {
          if (progressEvent.total) {
            const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
            setUploadProgress(percent);
          }
        }
      });
      if (resp.data && resp.data.complaint) {
        // merge extracted complaint into form
        setForm((prev) => ({ ...prev, product_name: resp.data.complaint.product_name || prev.product_name, complaint_type: resp.data.complaint.defect_type || prev.complaint_type, detailed_description: resp.data.complaint.defect_summary || prev.detailed_description }));
        setComplaints((prev) => [resp.data.complaint, ...prev]);
      }
    } catch (err) {
      console.error('upload failed', err);
    } finally {
      setUploading(false);
      setTimeout(() => setUploadProgress(0), 800);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const [chatText, setChatText] = useState('');
  const handleChatSend = async () => {
    if (!chatText.trim()) return;
    try {
      const resp = await axios.post('http://localhost:8000/api/ai/analyze', { text: chatText });
      if (resp.data && resp.data.complaint) {
        const c = resp.data.complaint;
        setForm((prev) => ({ ...prev, product_name: c.product_name || prev.product_name, complaint_type: c.defect_type || prev.complaint_type, detailed_description: c.defect_summary || prev.detailed_description }));
        setComplaints((prev) => [c, ...prev]);
        setExtracted(resp.data);
      }
      setChatText('');
    } catch (e) {
      console.error('chat analyze failed', e);
    }
  };

  const [extracted, setExtracted] = useState(null);
  const [notify, setNotify] = useState(null);

  const applyExtraction = () => {
    if (!extracted || !extracted.complaint) return;
    const c = extracted.complaint;
    setForm((prev) => ({
      ...prev,
      complaint_source: c.complaint_source || prev.complaint_source || '',
      customer_name: c.customer_name || prev.customer_name || '',
      product_name: c.product_name || prev.product_name || '',
      batch_lot_number: c.batch_lot_number || prev.batch_lot_number || '',
      detailed_description: c.defect_summary || prev.detailed_description || ''
    }));
    setComplaints((prev) => [c, ...prev]);
    setNotify({ type: 'success', text: 'Extraction applied to form' });
    setExtracted(null);
    setTimeout(() => setNotify(null), 3000);
  };

  const clearExtraction = () => {
    setExtracted(null);
    setNotify({ type: 'info', text: 'Extraction cleared' });
    setTimeout(() => setNotify(null), 2000);
  };

  const handleSave = async () => {
    try {
      const response = await axios.post('http://localhost:8000/api/complaints/', form);
      setComplaints((prev) => [response.data, ...prev]);
      // reset form partially
      setForm({ ...form, detailed_description: '' });
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="app-shell wide">
      <header className="hero">
        <h1>Log Customer Complaint</h1>
        <div className="hero-sub">API & FDF Quality Assurance Module</div>
      </header>

      <div className="split">
        <div className="left panel">
          <form onSubmit={(e) => { e.preventDefault(); handleSave(); }}>
            <div className="section">
              <h3>1. Origin & Customer Details</h3>
              <div className="row two">
                <label>
                  Complaint Source
                  <input name="complaint_source" value={form.complaint_source} onChange={handleChange} placeholder="Awaiting AI extraction..." />
                </label>
                <label>
                  Customer Name
                  <input name="customer_name" value={form.customer_name} onChange={handleChange} placeholder="Awaiting AI extraction..." />
                </label>
              </div>
            </div>

            <div className="section">
              <h3>2. Product & Batch Identification</h3>
              <div className="row two">
                <label>
                  Product Name
                  <input name="product_name" value={form.product_name} onChange={handleChange} placeholder="Awaiting AI extraction..." />
                </label>
                <label>
                  Product Strength/Grade
                  <input name="product_strength" value={form.product_strength} onChange={handleChange} placeholder="Awaiting AI extraction..." />
                </label>
              </div>
              <div className="row two">
                <label>
                  Batch/Lot Number
                  <input name="batch_lot_number" value={form.batch_lot_number} onChange={handleChange} placeholder="Awaiting AI extraction..." />
                </label>
                <label>
                  Manufacturing Date
                  <input name="manufacturing_date" value={form.manufacturing_date} onChange={handleChange} placeholder="Awaiting AI extraction..." />
                </label>
              </div>
              <div className="row two">
                <label>
                  Expiry Date
                  <input name="expiry_date" value={form.expiry_date} onChange={handleChange} placeholder="Awaiting AI extraction..." />
                </label>
                <label>
                  Quantity Affected
                  <input name="quantity_affected" value={form.quantity_affected} onChange={handleChange} placeholder="kg" />
                </label>
              </div>
            </div>

            <div className="section">
              <h3>3. Complaint Details</h3>
              <div className="row two">
                <label>
                  Complaint Type
                  <input name="complaint_type" value={form.complaint_type} onChange={handleChange} placeholder="Awaiting AI extraction..." />
                </label>
                <label>
                  Complaint Date
                  <input name="complaint_date" value={form.complaint_date} onChange={handleChange} placeholder="Awaiting AI extraction..." />
                </label>
              </div>
              <label>
                Detailed Complaint Description
                <textarea name="detailed_description" value={form.detailed_description} onChange={handleChange} placeholder="Awaiting AI extraction..." />
              </label>
            </div>

            <div className="section">
              <h3>4. Initial Assessment & Priority</h3>
              <div className="row two">
                <label>
                  Initial Severity
                  <input name="initial_severity" value={form.initial_severity} onChange={handleChange} placeholder="Awaiting AI extraction..." />
                </label>
                <label>
                  Priority
                  <input name="priority" value={form.priority} onChange={handleChange} placeholder="Awaiting AI extraction..." />
                </label>
              </div>
            </div>

            <div className="form-actions">
              <button type="button" className="btn-secondary" onClick={() => setForm({
                complaint_source: '', customer_name: '', product_name: '', product_strength: '', batch_lot_number: '', manufacturing_date: '', expiry_date: '', quantity_affected: '', complaint_type: '', complaint_date: '', detailed_description: '', initial_severity: '', priority: ''
              })}>Reset Form</button>
              <div className="spacer" />
              <button type="button" className="btn-primary" onClick={handleSave}>Save Complaint</button>
            </div>
          </form>
        </div>

        <aside className="right panel assistant">
          <div className="assistant-card">
            <h3>AI Complaint Intake Assistant <span className="badge">BETA</span></h3>
            <div className="upload-box" onClick={() => fileInputRef.current && fileInputRef.current.click()} onDrop={(e) => { e.preventDefault(); const f = e.dataTransfer.files && e.dataTransfer.files[0]; if (f) uploadFile(f); }} onDragOver={(e) => e.preventDefault()}>
              <input ref={fileInputRef} type="file" accept=".pdf,.docx,.txt,.eml" style={{ display: 'none' }} onChange={handleFileChange} />
              {uploading ? `Uploading ${uploadProgress}%` : 'Drag & drop complaint document here or '}<u style={{ cursor: 'pointer' }}>click to browse</u>
              <div className="small">Supported formats: PDF, DOCX, TXT, EML. Max file size: 10MB</div>
              {uploadProgress > 0 && (
                <div style={{ marginTop: 8 }}>
                  <div className="progress-bar"><div className="progress-fill" style={{ width: `${uploadProgress}%` }} /></div>
                </div>
              )}
            </div>

            <div className="progress">
              <div className="label">Extraction Progress</div>
              <div className="progress-bar"><div className="progress-fill" style={{ width: '10%' }} /></div>
              <div className="small muted">Analyzing document content and extracting key details...</div>
            </div>

            <div className="ai-assistant">
              <p>Upload a complaint document or paste text above. I will automatically extract the details and populate the form for you.</p>
            </div>

            <div className="chat-input">
              <input value={chatText} onChange={(e) => setChatText(e.target.value)} placeholder="Ask me anything about this complaint..." />
              <button className="send" onClick={handleChatSend}>➤</button>
            </div>

            {notify && (
              <div className={`notify ${notify.type}`}>{notify.text}</div>
            )}

            {extracted && (
              <div className="extraction-preview">
                <div className="extraction-header">
                  <strong>Extraction Preview</strong>
                  <div className="extraction-actions">
                    <button className="btn-secondary" onClick={clearExtraction}>Clear</button>
                    <button className="btn-primary" onClick={applyExtraction}>Apply to form</button>
                  </div>
                </div>
                <div className="extraction-body">
                  {extracted.filename && <div className="small muted">File: {extracted.filename}</div>}
                  {extracted.summary && <div className="summary">{extracted.summary}</div>}
                  <div className="fields">
                    {extracted.complaint && Object.entries(extracted.complaint).map(([k, v]) => (
                      <div key={k} className="field-row"><strong>{k}</strong>: <span>{String(v)}</span></div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>

      <section className="panel complaints-list">
        <h2>Complaints</h2>
        {complaints.length === 0 ? <p>No complaints yet.</p> : (
          <ul>
            {complaints.map((complaint) => (
              <li key={complaint.id} className="complaint-item">
                <div className="c-left"><strong>{complaint.product_name || 'Unnamed product'}</strong><div className="muted">{complaint.batch_lot_number}</div></div>
                <div className="c-right">{complaint.complaint_type || ''}</div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

export default App;
