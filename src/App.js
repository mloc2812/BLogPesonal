
import './App.css';
import Login from './Login';
import Register from './Register';


import React, { useState } from 'react';

function App() {
  const [showLogin, setShowLogin] = useState(true);
  const [user, setUser] = useState(null);

  return (
    <div className="App">
      <div className="auth-switcher">
        <button onClick={() => setShowLogin(true)} disabled={showLogin}>Đăng nhập</button>
        <button onClick={() => setShowLogin(false)} disabled={!showLogin}>Đăng ký</button>
      </div>
      {user ? (
        <div>
          <h2>Xin chào, {user.email}!</h2>
          <button onClick={() => { setUser(null); localStorage.removeItem('token'); }}>Đăng xuất</button>
        </div>
      ) : showLogin ? (
        <Login onLogin={setUser} />
      ) : (
        <Register onRegister={() => setShowLogin(true)} />
      )}
    </div>
  );
}

export default App;
