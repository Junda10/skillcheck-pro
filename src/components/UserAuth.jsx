import { useState, useEffect } from 'react';
import { User, X, Save } from 'lucide-react';
import { getUser, updateUser } from '../utils/progressTracking';

const UserAuth = ({ isOpen, onClose }) => {
  const [user, setUser] = useState(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    if (isOpen) {
      const currentUser = getUser();
      setUser(currentUser);
      setName(currentUser.name || '');
      setEmail(currentUser.email || '');
    }
  }, [isOpen]);

  const handleSave = () => {
    updateUser({ name, email });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="relative bg-slate-800 rounded-2xl shadow-2xl border border-slate-700 max-w-md w-full mx-4 animate-scale-in">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg bg-slate-700/50 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          aria-label="Close"
        >
          <X size={18} />
        </button>

        <div className="p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-blue-500/20 p-3 rounded-lg">
              <User className="text-blue-400" size={24} />
            </div>
            <h2 className="text-2xl font-bold text-white">User Profile</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Email (Optional)
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your email"
              />
            </div>

            {user && (
              <div className="pt-4 border-t border-slate-700">
                <p className="text-xs text-slate-400 mb-2">User ID: {user.id}</p>
                <p className="text-xs text-slate-400">
                  Joined: {new Date(user.createdAt).toLocaleDateString()}
                </p>
              </div>
            )}
          </div>

          <button
            onClick={handleSave}
            className="w-full mt-6 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-6 rounded-lg transition-all active:scale-[0.98] shadow-lg shadow-blue-900/40"
          >
            <Save size={18} />
            Save Profile
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserAuth;
