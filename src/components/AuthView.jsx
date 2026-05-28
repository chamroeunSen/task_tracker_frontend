import React, { useState } from 'react';

export default function AuthView({ onAuthSuccess, onLoginCall, onRegisterCall }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (isLogin) {
        const data = await onLoginCall(email, password);
        onAuthSuccess(data.token); // Save token up into primary layout app tree memory
      } else {
        await onRegisterCall(email, password);
        setIsLogin(true); // Jump smoothly back to log entry viewport row
        alert("Registration complete! Please verify your password credentials below.");
      }
    } catch (err) {
      setError(err.message || "Authentication transaction failed.");
    }
  };

  return (
    <div className="h-screen w-screen bg-[#121214] text-[#e4e4e7] flex items-center justify-center p-4">
      <div className="app-panel p-8 rounded-xl shadow-2xl w-full max-w-sm border border-zinc-800">
        <h2 className="text-xl font-bold text-center text-white mb-2">Orbit Workspaces</h2>
        <p className="text-xs text-center text-zinc-500 mb-6 uppercase tracking-wider">Cloud Access Passport</p>
        
        {error && <p className="text-xs text-red-400 bg-red-950/30 p-2.5 rounded border border-red-900/50 text-center mb-4">{error}</p>}
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="email" required placeholder="User email coordinate" value={email} onChange={e => setEmail(e.target.value)} className="w-full bg-[#121214] text-sm" />
          <input type="password" required placeholder="Security passphrase" value={password} onChange={e => setPassword(e.target.value)} className="w-full bg-[#121214] text-sm" />
          <button type="submit" className="primary w-full text-sm mt-2">{isLogin ? 'Sign In' : 'Initialize Account'}</button>
        </form>

        <div className="text-center mt-6 pt-4 border-t border-[#3f3f46]">
          <button onClick={() => setIsLogin(!isLogin)} className="text-xs text-blue-400 hover:underline">
            {isLogin ? "Don't have an account? Sign up" : "Already registered? Log in here"}
          </button>
        </div>
      </div>
    </div>
  );
}
