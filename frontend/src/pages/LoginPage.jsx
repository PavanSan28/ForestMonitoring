import React, { useState } from 'react';
import { useForestSystem } from '../hooks/useForestSystem';
import { Trees, Shield, MapPin, Wifi, Lock, Eye, EyeOff, Save } from 'lucide-react';

const DEFAULT_LOGIN_ID = 'Pavan_San';
const DEFAULT_PASSWORD = 'Pavan@12345';

const LoginPage = () => {
  const { loginOfficer } = useForestSystem();
  const [email, setEmail] = useState(() => {
    const savedLoginId = localStorage.getItem('silvaguard_login_id');
    if (!savedLoginId) localStorage.setItem('silvaguard_login_id', DEFAULT_LOGIN_ID);
    return savedLoginId || DEFAULT_LOGIN_ID;
  });
  const [password, setPassword] = useState(() => {
    const savedPassword = localStorage.getItem('silvaguard_login_password');
    if (!savedPassword) localStorage.setItem('silvaguard_login_password', DEFAULT_PASSWORD);
    return savedPassword || DEFAULT_PASSWORD;
  });
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('success');

  const handleSaveCredentials = () => {
    if (!email.trim() || !password.trim()) {
      setMessageType('error');
      setMessage('Enter both a login ID and password.');
      return;
    }

    localStorage.setItem('silvaguard_login_id', email.trim());
    localStorage.setItem('silvaguard_login_password', password);
    setMessageType('success');
    setMessage('Login credentials saved successfully.');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const savedEmail = localStorage.getItem('silvaguard_login_id');
    const savedPassword = localStorage.getItem('silvaguard_login_password');

    if (email.trim() !== savedEmail || password !== savedPassword) {
      setMessageType('error');
      setMessage('The login ID or password is incorrect.');
      return;
    }

    setMessage('');
    loginOfficer(email.trim(), rememberMe);
  };

  return (
    <div className="flex h-screen w-full bg-slate-50 flex-col md:flex-row">
      {/* Left side - Branding */}
      <div className="bg-forest-950 text-white md:w-1/2 p-8 md:p-16 flex flex-col justify-between hidden md:flex">
        <div>
          <div className="flex items-center gap-3 mb-12">
            <Shield className="w-10 h-10 text-emerald-500" />
            <h1 className="text-3xl font-bold tracking-tight">ForestGuard IoT</h1>
          </div>
          
          <h2 className="text-4xl font-bold mb-6 leading-tight">
            Smart Illegal Tree-Cutting Detection & Forest Monitoring System
          </h2>
          <p className="text-forest-200 text-lg mb-12 max-w-md">
            Protecting our forests with advanced acoustic detection, real-time vibration analysis, and GPS tracking.
          </p>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="bg-forest-900 p-3 rounded-xl border border-forest-800">
                <Wifi className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">Real-Time Monitoring</h3>
                <p className="text-forest-300 text-sm">24/7 continuous telemetry streaming</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="bg-forest-900 p-3 rounded-xl border border-forest-800">
                <Trees className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">Acoustic Detection</h3>
                <p className="text-forest-300 text-sm">Machine learning chainsaw recognition</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="bg-forest-900 p-3 rounded-xl border border-forest-800">
                <MapPin className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">GPS Tracking</h3>
                <p className="text-forest-300 text-sm">Precise incident location mapping</p>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Mobile Header (visible only on small screens) */}
      <div className="bg-forest-950 p-6 text-white md:hidden flex items-center gap-3">
        <Shield className="w-8 h-8 text-emerald-500" />
        <h1 className="text-xl font-bold">ForestGuard IoT</h1>
      </div>

      {/* Right side - Login Form */}
      <div className="flex-1 flex items-center justify-center p-6 bg-slate-50">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-card border border-slate-200 p-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-slate-800">Officer Portal Access</h2>
            <p className="text-slate-500 text-sm mt-2">Edit or set the login ID and password</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Login ID
              </label>
              <input
                type="text"
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                placeholder="Enter login ID"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all pr-12"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="absolute right-4 top-3.5 text-slate-400 hover:text-slate-600"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSaveCredentials}
              className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium py-2.5 rounded-xl transition-colors flex items-center justify-center gap-2"
            >
              <Save className="w-4 h-4" /> Save Login Credentials
            </button>

            {message && (
              <p className={`text-sm rounded-lg px-3 py-2 ${messageType === 'error' ? 'bg-red-50 text-red-700' : 'bg-emerald-50 text-emerald-700'}`}>
                {message}
              </p>
            )}

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span className="text-sm text-slate-600">Remember me</span>
              </label>
              <a href="#" className="text-sm text-emerald-600 hover:text-emerald-700 font-medium">
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              className="w-full bg-forest-800 hover:bg-forest-900 text-white font-medium py-3 rounded-xl transition-colors shadow-sm flex items-center justify-center gap-2"
            >
              Secure Login <Lock className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-center gap-2 text-slate-400 text-xs">
            <Lock className="w-3 h-3" />
            <span>Encrypted connection • Authorized personnel only</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
