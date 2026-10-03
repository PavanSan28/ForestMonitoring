import React, { useState } from 'react';
import { useForestSystem } from '../hooks/useForestSystem';
import { Trees, Shield, MapPin, Radio, Wifi, Lock, Eye, EyeOff } from 'lucide-react';

const LoginPage = () => {
  const { loginOfficer } = useForestSystem();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    loginOfficer(email, rememberMe);
  };

  return (
    <div className="flex h-screen w-full bg-slate-50 flex-col md:flex-row">
      {/* Left side - Branding */}
      <div className="bg-forest-950 text-white md:w-1/2 p-8 md:p-16 flex flex-col justify-between hidden md:flex">
        <div>
          <div className="flex items-center gap-3 mb-12">
            <Shield className="w-10 h-10 text-emerald-500" />
            <h1 className="text-3xl font-bold tracking-tight">SilvaGuard IoT</h1>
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

            <div className="flex items-center gap-4">
              <div className="bg-forest-900 p-3 rounded-xl border border-forest-800">
                <Radio className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">IoT Sensor Network</h3>
                <p className="text-forest-300 text-sm">ESP32-based mesh communication</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16">
          <p className="text-forest-400 text-sm">Powered by ESP32 & NodeMCU</p>
          <div className="flex gap-2 mt-2">
            <span className="px-3 py-1 bg-forest-900 border border-forest-800 rounded-md text-xs text-forest-300 font-mono">ESP32-WROOM-32</span>
            <span className="px-3 py-1 bg-forest-900 border border-forest-800 rounded-md text-xs text-forest-300 font-mono">NEO-6M GPS</span>
            <span className="px-3 py-1 bg-forest-900 border border-forest-800 rounded-md text-xs text-forest-300 font-mono">SW-420</span>
          </div>
        </div>
      </div>

      {/* Mobile Header (visible only on small screens) */}
      <div className="bg-forest-950 p-6 text-white md:hidden flex items-center gap-3">
        <Shield className="w-8 h-8 text-emerald-500" />
        <h1 className="text-xl font-bold">SilvaGuard IoT</h1>
      </div>

      {/* Right side - Login Form */}
      <div className="flex-1 flex items-center justify-center p-6 bg-slate-50">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-card border border-slate-200 p-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-slate-800">Officer Portal Access</h2>
            <p className="text-slate-500 text-sm mt-2">Sign in to access the monitoring dashboard</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Official Email Address
              </label>
              <input
                type="email"
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                placeholder="officer@forest.gov"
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
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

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
