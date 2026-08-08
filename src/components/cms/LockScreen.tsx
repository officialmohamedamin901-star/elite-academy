import React, { useState, useRef } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Lock, Key, ArrowLeft, Eye, EyeOff, ShieldCheck, AlertCircle } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

interface LockScreenProps {
  onReturnToWebsite?: () => void;
}

export const LockScreen: React.FC<LockScreenProps> = ({ onReturnToWebsite }) => {
  const { login, isLoading } = useAuth();
  const toast = useToast();

  const [passcode, setPasscode] = useState('');
  const [showPasscode, setShowPasscode] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isShaking, setIsShaking] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);

  const triggerShake = () => {
    setIsShaking(true);
    setTimeout(() => {
      setIsShaking(false);
    }, 500);
  };

  const handleUnlockSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const trimmedPasscode = passcode.trim();

    if (!trimmedPasscode) {
      setErrorMessage('Passcode is required');
      triggerShake();
      return;
    }

    const success = await login('admin@eliteacademy.ac.ke', trimmedPasscode);

    if (success) {
      setErrorMessage(null);
      toast.success('CMS Unlocked!', 'Welcome to Elite Integrated Academy CMS.');
    } else {
      setErrorMessage('Incorrect passcode');
      triggerShake();
      setPasscode('');
      if (inputRef.current) {
        inputRef.current.focus();
      }
      toast.error('Access Denied', 'Incorrect passcode. Try "elite2013".');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-chocolate-950 text-warm-bg flex items-center justify-center p-4 sm:p-6 overflow-hidden font-sans">
      
      {/* Shake Keyframes & M3 Radiance */}
      <style>{`
        @keyframes lockShake {
          0%, 100% { transform: translateX(0); }
          20%, 60% { transform: translateX(-12px); }
          40%, 80% { transform: translateX(12px); }
        }
        .animate-lock-shake {
          animation: lockShake 0.45s cubic-bezier(.36,.07,.19,.97) both;
        }
      `}</style>

      {/* Background Radiance for Material Design 3 Depth */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-caramel-500/15 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-gold-500/15 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-md w-full z-10">
        
        {/* Navigation back to website */}
        {onReturnToWebsite && (
          <button
            type="button"
            onClick={onReturnToWebsite}
            className="inline-flex items-center space-x-2 text-xs font-bold text-gold-400 hover:text-gold-300 transition-colors mb-6 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Public School Website</span>
          </button>
        )}

        {/* Lock Screen Card with Material Design 3 surface elevations */}
        <div className={`bg-chocolate-900/95 border border-gold-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl space-y-6 transition-all ${isShaking ? 'animate-lock-shake border-rose-500/80 ring-2 ring-rose-500/40' : ''}`}>
          
          {/* Header */}
          <div className="text-center space-y-3">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-chocolate-800/90 text-gold-300 border border-gold-500/40 shadow-xl relative mx-auto">
              <Lock className="w-8 h-8 text-gold-300" />
              <span className="absolute -bottom-1 -right-1 p-1 bg-caramel-500 rounded-full text-white shadow-md">
                <Key className="w-3.5 h-3.5" />
              </span>
            </div>
            
            <h1 className="font-heading text-2xl font-extrabold text-gold-300 tracking-tight">
              Elite Integrated Academy CMS
            </h1>
            <p className="text-xs text-warm-bg/70 max-w-xs mx-auto leading-relaxed">
              This CMS is password-protected. Enter the security passcode to access the administrative portal.
            </p>
          </div>

          {/* Passcode Unlock Form */}
          <form onSubmit={handleUnlockSubmit} className="space-y-5">
            
            {/* Error Banner */}
            {errorMessage && (
              <div className="p-3.5 rounded-2xl bg-rose-950/90 border border-rose-500/60 text-rose-200 text-xs leading-relaxed font-semibold flex items-center justify-center space-x-2 animate-fadeIn">
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Passcode Input Field */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-gold-300/90">
                Enter Passcode
              </label>
              
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gold-400">
                  <Key className="w-4 h-4" />
                </div>
                
                <input
                  ref={inputRef}
                  type={showPasscode ? 'text' : 'password'}
                  required
                  autoFocus
                  value={passcode}
                  onChange={(e) => {
                    setPasscode(e.target.value);
                    if (errorMessage) setErrorMessage(null);
                  }}
                  placeholder="Enter passcode"
                  className={`w-full bg-chocolate-950 border rounded-2xl pl-10 pr-10 py-3.5 text-xs text-white placeholder-warm-bg/30 focus:outline-none transition-all font-mono tracking-wider ${
                    errorMessage
                      ? 'border-rose-500/80 focus:border-rose-500 ring-1 ring-rose-500/40'
                      : 'border-gold-500/30 focus:border-gold-400 focus:ring-1 focus:ring-gold-400/50'
                  }`}
                />
                
                <button
                  type="button"
                  onClick={() => setShowPasscode(!showPasscode)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-warm-bg/50 hover:text-gold-300 transition-colors cursor-pointer"
                  title={showPasscode ? 'Hide passcode' : 'Show passcode'}
                >
                  {showPasscode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              <div className="flex items-center justify-between text-[11px] text-warm-bg/60 pt-1">
                <span>Passcode: <strong className="text-gold-400 font-mono">elite2013</strong></span>
                <span className="text-emerald-400 flex items-center space-x-1 font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Protected</span>
                </span>
              </div>
            </div>

            {/* Unlock Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-caramel-500 to-caramel-600 hover:from-caramel-600 hover:to-caramel-700 text-white font-heading font-extrabold text-xs uppercase tracking-wider shadow-lg border border-gold-400/40 transition-all flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50 active:scale-[0.99]"
            >
              <Lock className="w-4 h-4 text-gold-200" />
              <span>{isLoading ? 'Verifying Passcode...' : 'Unlock CMS'}</span>
            </button>
          </form>

          {/* Footer Badge */}
          <div className="pt-4 border-t border-chocolate-800/80 flex items-center justify-between text-[11px] text-warm-bg/50">
            <span className="flex items-center space-x-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Elite Integrated Academy Security</span>
            </span>
            <span className="font-mono text-gold-400/80">v2.6 Locked</span>
          </div>

        </div>
      </div>
    </div>
  );
};
