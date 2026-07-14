import { useState } from 'react';
import { motion } from 'framer-motion';

// PIN is stored here so it can be changed easily.
// TODO: When backend is connected, move authentication to server-side.
export const ADMIN_PIN = '1234';

interface AdminLoginProps {
  onSuccess: () => void;
}

export default function AdminLogin({ onSuccess }: AdminLoginProps) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === ADMIN_PIN) {
      onSuccess();
    } else {
      setError(true);
      setTimeout(() => setError(false), 600);
      setPin('');
    }
  };

  return (
    <div className="admin-login">
      <motion.div
        className="admin-login-card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="admin-login-title">Admin Access</div>
        <div className="admin-login-sub">Enter the admin PIN to continue</div>
        <form onSubmit={handleSubmit}>
          <input
            type="password"
            maxLength={8}
            className={`admin-pin-input ${error ? 'error' : ''}`}
            value={pin}
            onChange={e => setPin(e.target.value)}
            placeholder="••••"
            autoFocus
          />
          <button type="submit" className="admin-submit-btn">
            Sign In
          </button>
        </form>
      </motion.div>
    </div>
  );
}
