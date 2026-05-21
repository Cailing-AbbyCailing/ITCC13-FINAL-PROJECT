import React from 'react';

// Defining the types for your component's props
interface GameMenuProps {
  onStartGame: () => void;
}

export default function GameMenu({ onStartGame }: GameMenuProps) {
  const handleExit = () => {
    if (confirm("Are you sure you want to exit?")) {
      window.close();
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        {/* Fixed: changed 'lille' to 'title' */}
        <h1 style={styles.title}>♞ Knight's Tour</h1>
        <p style={styles.subtitle}>Can you visit every square?</p>
        
        <div style={styles.buttonContainer}>
          {/* Fixed: lowercase 'button' */}
          <button style={styles.startButton} onClick={onStartGame}>
            Start Game
          </button>
          {/* Fixed: lowercase 'button' */}
          <button style={styles.exitButton} onClick={handleExit}>
            Exit
          </button>
        </div>
      </div>
    </div>
  );
}

// Inline styling object typed out for TypeScript stability
const styles: { [key: string]: React.CSSProperties } = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    backgroundColor: '#13002b', // The exact rich, deep dark violet from your reference!
    fontFamily: 'sans-serif',
  },
  card: {
    textAlign: 'center',
    padding: '40px',
    borderRadius: '16px',
    backgroundColor: '#1e0a3d', // A slightly lighter violet tile for contrast
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5)', // Darker shadow for depth
    border: '1px solid #3b1375', // Soft glowing border trim
    minWidth: '320px',
  },
  title: {
    fontSize: '2.5rem',
    marginBottom: '10px',
    color: '#ffffff', // Bright white text to pop out
    fontWeight: 'bold',
    letterSpacing: '0.5px',
  },
  subtitle: {
    color: '#bfa3ff', // Soft, readable lavender text
    marginBottom: '35px',
    fontSize: '1rem',
  },
  buttonContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
  },
  startButton: {
    padding: '14px 40px',
    fontSize: '1.1rem',
    backgroundColor: '#8b5cf6', // Vibrant violet primary button
    color: '#ffffff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: 'background-color 0.2s',
  },
  exitButton: {
    padding: '14px 40px',
    fontSize: '1.1rem',
    backgroundColor: '#3b1375', // Muted deep violet secondary button
    color: '#ddccff',
    border: '1px solid #5b21b6',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: 'all 0.2s',
  },
};