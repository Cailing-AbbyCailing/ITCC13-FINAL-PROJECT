import React from 'react';

interface GameModeMenuProps {
  onSelectMode: (mode: 'single' | 'multi') => void;
  onBack: () => void;
}

export default function GameModeMenu({ onSelectMode, onBack }: GameModeMenuProps) {
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Choose Game Mode</h1>
        <p style={styles.subtitle}>Select how you want to play</p>
        
        <div style={styles.buttonContainer}>
          <button style={styles.modeButton} onClick={() => onSelectMode('single')}>
            👤 Single Player
          </button>
          <button style={styles.modeButton} onClick={() => onSelectMode('multi')}>
            👥 Multiplayer
          </button>
          
          <hr style={styles.divider} />
          
          <button style={styles.backButton} onClick={onBack}>
            ← Back to Menu
          </button>
        </div>
      </div>
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    backgroundColor: '#13002b', // Same deep dark violet background
    fontFamily: 'sans-serif',
  },
  card: {
    textAlign: 'center',
    padding: '40px',
    borderRadius: '16px',
    backgroundColor: '#1e0a3d', 
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5)', 
    border: '1px solid #3b1375', 
    minWidth: '340px',
  },
  title: {
    fontSize: '2.2rem',
    marginBottom: '10px',
    color: '#ffffff',
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#bfa3ff',
    marginBottom: '35px',
    fontSize: '1rem',
  },
  buttonContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
  },
  modeButton: {
    padding: '14px 40px',
    fontSize: '1.1rem',
    backgroundColor: '#8b5cf6', // Matching vibrant violet
    color: '#ffffff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 'bold',
    textAlign: 'left', // Aligns icons neatly
    paddingLeft: '24px',
  },
  divider: {
    border: 'none',
    borderTop: '1px solid #3b1375',
    margin: '10px 0',
  },
  backButton: {
    padding: '12px 40px',
    fontSize: '1rem',
    backgroundColor: 'transparent',
    color: '#bfa3ff',
    border: '1px solid #5b21b6',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 'bold',
  },
};