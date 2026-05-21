import React from 'react';

interface PlayerSelectProps {
  onSelectPlayer: (player: 1 | 2) => void;
  onBack: () => void;
}

export default function PlayerSelectMenu({ onSelectPlayer, onBack }: PlayerSelectProps) {
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Select Player</h1>
        <p style={styles.subtitle}>Choose your side for the duel</p>
        
        <div style={styles.buttonContainer}>
          <button style={styles.player1Button} onClick={() => onSelectPlayer(1)}>
             ⚪ Player 1 (White)
          </button>
          
          <button style={styles.player2Button} onClick={() => onSelectPlayer(2)}>
             ⚫ Player 2 (Black)
          </button>
          
          <hr style={styles.divider} />
          
          <button style={styles.backButton} onClick={onBack}>
            ← Back to Game Mode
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
    backgroundColor: '#13002b',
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
  player1Button: {
    padding: '14px 40px',
    fontSize: '1.1rem',
    backgroundColor: '#ffffff', 
    color: '#13002b',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 'bold',
  },
  player2Button: {
    padding: '14px 40px',
    fontSize: '1.1rem',
    backgroundColor: '#3b1375', 
    color: '#ffffff',
    border: '1px solid #5b21b6',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 'bold',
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