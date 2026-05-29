import React from 'react';

const Home = () => {
  return (
    <div style={{ textAlign: 'center', marginTop: '40px', fontFamily: 'Arial', padding: '20px' }}>
      <h1>Welcome to PC Builder Guide 💻</h1>
      <p style={{ fontSize: '1.2em', color: '#666', maxWidth: '600px', margin: '20px auto' }}>
        Your one-stop academic blueprint for planning, budgeting, and designing your next high-performance desktop system.
      </p>

      <div style={{ margin: '30px auto', maxWidth: '500px' }}>
        <img 
          src="https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=500&auto=format&fit=crop&q=60" 
          alt="PC Hardware Conceptual Setup" 
          style={{ 
            width: '100%', 
            borderRadius: '8px', 
            boxShadow: '0 4px 8px rgba(0,0,0,0.1)' 
          }} 
        />
      </div>

      <div style={{ marginTop: '20px' }}>
        <p>Navigate to the <strong>PC Builder</strong> tab above to start configuring live setups!</p>
      </div>
    </div>
  );
};

export default Home;