'use client';
import { useState } from 'react';

export default function Home() {
  const [step, setStep] = useState('intro');
  const [projectName, setProjectName] = useState('');
  const [selectedApis, setSelectedApis] = useState([]);
  const [generatedKey, setGeneratedKey] = useState('');

  const apis = [
    { id: 'maps', name: 'Google Maps API', description: 'Embed maps, geocoding, and directions' },
    { id: 'youtube', name: 'YouTube Data API', description: 'Access YouTube videos and channels' },
    { id: 'drive', name: 'Google Drive API', description: 'Manage files in Google Drive' },
    { id: 'calendar', name: 'Google Calendar API', description: 'Create and manage calendar events' },
    { id: 'gmail', name: 'Gmail API', description: 'Send and read emails' },
    { id: 'sheets', name: 'Google Sheets API', description: 'Read and write spreadsheet data' },
    { id: 'translate', name: 'Google Translate API', description: 'Translate text between languages' },
    { id: 'vision', name: 'Google Vision API', description: 'Image recognition and analysis' },
  ];

  const toggleApi = (apiId) => {
    setSelectedApis(prev =>
      prev.includes(apiId)
        ? prev.filter(id => id !== apiId)
        : [...prev, apiId]
    );
  };

  const generateMockKey = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
    let key = 'AIzaSy';
    for (let i = 0; i < 32; i++) {
      key += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return key;
  };

  const handleCreateKey = () => {
    if (selectedApis.length === 0) {
      alert('Please select at least one API');
      return;
    }
    setGeneratedKey(generateMockKey());
    setStep('result');
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedKey);
    alert('API key copied to clipboard!');
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Google API Key Manager</h1>

        {step === 'intro' && (
          <div style={styles.section}>
            <div style={styles.warningBox}>
              <h3 style={styles.warningTitle}>⚠️ Important Notice</h3>
              <p style={styles.warningText}>
                This is a demonstration tool. To create real Google API keys, you need to:
              </p>
              <ol style={styles.warningList}>
                <li>Visit the <a href="https://console.cloud.google.com" target="_blank" rel="noopener noreferrer" style={styles.link}>Google Cloud Console</a></li>
                <li>Create or select a project</li>
                <li>Enable the APIs you need</li>
                <li>Go to "Credentials" and create an API key</li>
              </ol>
              <p style={styles.warningText}>
                This tool will guide you through the process and generate a demo key for educational purposes.
              </p>
            </div>
            <button onClick={() => setStep('setup')} style={styles.primaryButton}>
              Get Started
            </button>
            <a
              href="https://console.cloud.google.com/apis/credentials"
              target="_blank"
              rel="noopener noreferrer"
              style={styles.secondaryButton}
            >
              Go to Google Cloud Console →
            </a>
          </div>
        )}

        {step === 'setup' && (
          <div style={styles.section}>
            <h2 style={styles.subtitle}>Step 1: Project Configuration</h2>
            <div style={styles.formGroup}>
              <label style={styles.label}>Project Name:</label>
              <input
                type="text"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                placeholder="My Awesome Project"
                style={styles.input}
              />
            </div>

            <h2 style={styles.subtitle}>Step 2: Select APIs</h2>
            <div style={styles.apiGrid}>
              {apis.map(api => (
                <div
                  key={api.id}
                  onClick={() => toggleApi(api.id)}
                  style={{
                    ...styles.apiCard,
                    ...(selectedApis.includes(api.id) ? styles.apiCardSelected : {})
                  }}
                >
                  <div style={styles.checkbox}>
                    {selectedApis.includes(api.id) && '✓'}
                  </div>
                  <h3 style={styles.apiName}>{api.name}</h3>
                  <p style={styles.apiDescription}>{api.description}</p>
                </div>
              ))}
            </div>

            <div style={styles.buttonGroup}>
              <button onClick={() => setStep('intro')} style={styles.secondaryButton}>
                Back
              </button>
              <button onClick={handleCreateKey} style={styles.primaryButton}>
                Generate Demo Key
              </button>
            </div>
          </div>
        )}

        {step === 'result' && (
          <div style={styles.section}>
            <h2 style={styles.subtitle}>✅ Demo API Key Generated</h2>

            <div style={styles.infoBox}>
              <p><strong>Project:</strong> {projectName || 'Unnamed Project'}</p>
              <p><strong>Enabled APIs:</strong> {selectedApis.length}</p>
              <ul style={styles.selectedList}>
                {selectedApis.map(apiId => {
                  const api = apis.find(a => a.id === apiId);
                  return <li key={apiId}>{api.name}</li>;
                })}
              </ul>
            </div>

            <div style={styles.keyBox}>
              <label style={styles.label}>Your Demo API Key:</label>
              <div style={styles.keyDisplay}>
                <code style={styles.keyText}>{generatedKey}</code>
                <button onClick={copyToClipboard} style={styles.copyButton}>
                  Copy
                </button>
              </div>
            </div>

            <div style={styles.warningBox}>
              <h3 style={styles.warningTitle}>📝 Next Steps for Real Implementation:</h3>
              <ol style={styles.warningList}>
                <li>Go to <a href="https://console.cloud.google.com" target="_blank" rel="noopener noreferrer" style={styles.link}>Google Cloud Console</a></li>
                <li>Create a new project or select an existing one</li>
                <li>Navigate to "APIs & Services" → "Library"</li>
                <li>Enable the APIs you selected above</li>
                <li>Go to "Credentials" → "Create Credentials" → "API Key"</li>
                <li>Restrict your API key (by IP, referrer, or API)</li>
                <li>Never expose your real API key in client-side code</li>
              </ol>
            </div>

            <div style={styles.buttonGroup}>
              <button onClick={() => {
                setStep('intro');
                setProjectName('');
                setSelectedApis([]);
                setGeneratedKey('');
              }} style={styles.primaryButton}>
                Start Over
              </button>
              <a
                href="https://console.cloud.google.com/apis/credentials"
                target="_blank"
                rel="noopener noreferrer"
                style={styles.secondaryButton}
              >
                Create Real Key →
              </a>
            </div>
          </div>
        )}
      </div>

      <footer style={styles.footer}>
        <p>Demo tool for educational purposes only • Visit Google Cloud Console for real API keys</p>
      </footer>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '20px',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  card: {
    maxWidth: '900px',
    margin: '0 auto',
    background: 'white',
    borderRadius: '16px',
    padding: '40px',
    boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
  },
  title: {
    fontSize: '36px',
    fontWeight: 'bold',
    color: '#1a202c',
    marginBottom: '30px',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: '24px',
    fontWeight: '600',
    color: '#2d3748',
    marginBottom: '20px',
  },
  section: {
    marginTop: '20px',
  },
  warningBox: {
    background: '#fff3cd',
    border: '2px solid #ffc107',
    borderRadius: '8px',
    padding: '20px',
    marginBottom: '20px',
  },
  warningTitle: {
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#856404',
    marginBottom: '10px',
  },
  warningText: {
    color: '#856404',
    lineHeight: '1.6',
    marginBottom: '10px',
  },
  warningList: {
    color: '#856404',
    lineHeight: '1.8',
    marginLeft: '20px',
  },
  infoBox: {
    background: '#e6f7ff',
    border: '2px solid #1890ff',
    borderRadius: '8px',
    padding: '20px',
    marginBottom: '20px',
  },
  formGroup: {
    marginBottom: '20px',
  },
  label: {
    display: 'block',
    fontSize: '16px',
    fontWeight: '600',
    color: '#2d3748',
    marginBottom: '8px',
  },
  input: {
    width: '100%',
    padding: '12px',
    fontSize: '16px',
    border: '2px solid #e2e8f0',
    borderRadius: '8px',
    outline: 'none',
    transition: 'border-color 0.2s',
  },
  apiGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
    gap: '16px',
    marginBottom: '30px',
  },
  apiCard: {
    border: '2px solid #e2e8f0',
    borderRadius: '8px',
    padding: '16px',
    cursor: 'pointer',
    transition: 'all 0.2s',
    position: 'relative',
  },
  apiCardSelected: {
    borderColor: '#667eea',
    background: '#f7fafc',
  },
  checkbox: {
    position: 'absolute',
    top: '12px',
    right: '12px',
    width: '24px',
    height: '24px',
    border: '2px solid #cbd5e0',
    borderRadius: '4px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '16px',
    color: '#667eea',
    fontWeight: 'bold',
  },
  apiName: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#2d3748',
    marginBottom: '8px',
    paddingRight: '30px',
  },
  apiDescription: {
    fontSize: '14px',
    color: '#718096',
    lineHeight: '1.4',
  },
  keyBox: {
    marginBottom: '20px',
  },
  keyDisplay: {
    display: 'flex',
    gap: '10px',
    alignItems: 'center',
  },
  keyText: {
    flex: 1,
    background: '#f7fafc',
    padding: '16px',
    borderRadius: '8px',
    fontSize: '14px',
    color: '#2d3748',
    wordBreak: 'break-all',
    border: '2px solid #e2e8f0',
  },
  copyButton: {
    padding: '12px 24px',
    background: '#48bb78',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'background 0.2s',
  },
  buttonGroup: {
    display: 'flex',
    gap: '12px',
    justifyContent: 'center',
    marginTop: '30px',
  },
  primaryButton: {
    padding: '14px 32px',
    background: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'background 0.2s',
    textDecoration: 'none',
    display: 'inline-block',
  },
  secondaryButton: {
    padding: '14px 32px',
    background: 'white',
    color: '#667eea',
    border: '2px solid #667eea',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s',
    textDecoration: 'none',
    display: 'inline-block',
  },
  link: {
    color: '#667eea',
    fontWeight: '600',
    textDecoration: 'underline',
  },
  selectedList: {
    marginTop: '10px',
    marginLeft: '20px',
    color: '#2d3748',
  },
  footer: {
    textAlign: 'center',
    marginTop: '40px',
    color: 'white',
    fontSize: '14px',
  },
};
