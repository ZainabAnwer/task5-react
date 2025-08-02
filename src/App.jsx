import React from 'react';
import CounterApp from './CounterApp';

const App = () => {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      background: '#e0eafc' // optional background color
    }}>
      <CounterApp />
    </div>
  );
};

export default App;


