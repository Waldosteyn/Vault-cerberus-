
import React, { useState, useEffect } from 'react';

interface PasskeyModalProps {
  onSuccess: () => void;
  onClose: () => void;
  correctPasskey: string;
  title?: string;
}

const PasskeyModal: React.FC<PasskeyModalProps> = ({ onSuccess, onClose, correctPasskey, title = "Passkey Required" }) => {
  const [passkey, setPasskey] = useState<string>('');
  const [error, setError] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleInput = (num: string) => {
    if (passkey.length < 6) {
      setPasskey(prev => prev + num);
      setError(false);
    }
  };

  const handleDelete = () => {
    setPasskey(prev => prev.slice(0, -1));
    setError(false);
  };

  useEffect(() => {
    if (passkey.length === 6) {
      setIsProcessing(true);
      setTimeout(() => {
        if (passkey === correctPasskey) {
          onSuccess();
        } else {
          setError(true);
          setPasskey('');
          setIsProcessing(false);
          // Optional: Add log for failed attempt
        }
      }, 1000);
    }
  }, [passkey, correctPasskey, onSuccess]);

  const numpad = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'CLR', '0', 'DEL'];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/95 backdrop-blur-md">
      <div className="glass w-full max-w-sm rounded-[2.5rem] overflow-hidden border-sky-500/20 shadow-2xl shadow-sky-500/10">
        <div className="p-10 flex flex-col items-center">
          <div className="w-20 h-20 bg-sky-500/10 rounded-full flex items-center justify-center mb-6 border border-sky-500/20 relative">
            <i className={`fa-solid fa-shield-halved text-3xl ${isProcessing ? 'animate-pulse text-sky-400' : 'text-sky-500'}`}></i>
            {error && (
              <div className="absolute -top-1 -right-1 w-6 h-6 bg-rose-500 rounded-full flex items-center justify-center animate-bounce">
                <i className="fa-solid fa-exclamation text-[10px] text-white"></i>
              </div>
            )}
          </div>
          
          <h3 className="text-2xl font-bold mb-1 tracking-tight">{title}</h3>
          <p className="text-sm text-slate-500 mb-8 font-medium">Verify Cerberus Authorization</p>

          {/* Dots Display */}
          <div className="flex gap-4 mb-10">
            {[...Array(6)].map((_, i) => (
              <div 
                key={i} 
                className={`w-4 h-4 rounded-full border-2 transition-all duration-300 ${
                  i < passkey.length 
                    ? 'bg-sky-500 border-sky-500 shadow-[0_0_15px_#0ea5e9]' 
                    : error 
                    ? 'border-rose-500 bg-rose-500/20' 
                    : 'border-slate-800 bg-slate-900'
                } ${error ? 'animate-shake' : ''}`}
              ></div>
            ))}
          </div>

          {/* Numeric Keypad */}
          <div className="grid grid-cols-3 gap-4 w-full">
            {numpad.map((key) => (
              <button
                key={key}
                disabled={isProcessing}
                onClick={() => {
                  if (key === 'CLR') setPasskey('');
                  else if (key === 'DEL') handleDelete();
                  else handleInput(key);
                }}
                className={`h-16 flex items-center justify-center rounded-2xl text-xl font-bold transition-all active:scale-95 ${
                  key === 'CLR' || key === 'DEL' 
                    ? 'text-slate-500 hover:text-slate-300' 
                    : 'bg-slate-800/40 hover:bg-slate-700/60 text-slate-100'
                } border border-slate-700/50`}
              >
                {key === 'DEL' ? <i className="fa-solid fa-backspace text-lg"></i> : key}
              </button>
            ))}
          </div>

          <button 
            onClick={onClose}
            className="mt-8 text-xs font-bold text-slate-500 hover:text-rose-400 uppercase tracking-widest transition-colors"
          >
            Abort Protocol
          </button>
        </div>
      </div>
    </div>
  );
};

export default PasskeyModal;
