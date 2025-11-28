import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, ArrowRight } from 'lucide-react';
import { adminCredentials } from '../lib/db';

const Login: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
if (username === adminCredentials.username && password === adminCredentials.password) {
    navigate('/dashboard');
} else {
    setError('Invalid credentials');
}

  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center relative overflow-hidden">
        {/* Abstract Background */}
        <div className="absolute inset-0 bg-gradient-to-tr from-zinc-900 to-black z-0"></div>
        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-yellow-400/5 rounded-full blur-[100px]"></div>

        <div className="relative z-10 w-full max-w-md p-8">
            <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-8 shadow-2xl backdrop-blur-xl">
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Lock className="text-black" size={28} />
                    </div>
                    <h2 className="text-3xl font-bold uppercase italic text-white">Admin <span className="text-yellow-400">Portal</span></h2>
                    <p className="text-zinc-500 text-sm mt-2 uppercase tracking-widest">Restricted Access</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
                    {error && (
                        <div className="bg-red-500/10 border border-red-500/50 text-red-500 text-xs font-bold uppercase p-3 rounded text-center tracking-widest">
                            {error}
                        </div>
                    )}
                    
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">Username</label>
                        <input 
                            type="text" 
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="w-full bg-black border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-yellow-400 transition-colors"
                            placeholder="admin"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">Password</label>
                        <input 
                            type="password" 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-black border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-yellow-400 transition-colors"
                            placeholder="admin"
                        />
                    </div>

                    <button 
                        type="submit"
                        className="w-full bg-yellow-400 text-black font-bold uppercase tracking-widest py-4 rounded-lg hover:bg-white transition-colors flex items-center justify-center gap-2 group"
                    >
                        Access Dashboard
                        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                </form>
                
                <div className="mt-8 text-center">
                    <a href="/" className="text-xs text-zinc-600 hover:text-white transition-colors uppercase tracking-widest">
                        ← Back to Site
                    </a>
                </div>
            </div>
        </div>
    </div>
  );
};

export default Login;