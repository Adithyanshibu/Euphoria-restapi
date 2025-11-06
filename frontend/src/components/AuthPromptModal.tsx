import React from 'react';
import { useNavigate } from 'react-router-dom';

const AuthPromptModal: React.FC<{ open: boolean; onClose: () => void }> = ({ open, onClose }) => {
  const navigate = useNavigate();
  if (!open) return null;
  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded shadow-lg w-80 text-center">
        <h2 className="text-lg font-bold mb-4">Please log in or sign up</h2>
        <p className="mb-6">You need to be logged in to perform this action.</p>
        <div className="flex justify-center gap-4">
          <button
            className="bg-purple-600 text-white px-4 py-2 rounded"
            onClick={() => { onClose(); navigate('/login'); }}
          >
            Login
          </button>
          <button
            className="bg-gray-200 text-gray-800 px-4 py-2 rounded"
            onClick={() => { onClose(); navigate('/signup'); }}
          >
            Sign Up
          </button>
        </div>
        <button className="mt-4 text-xs text-gray-400 hover:underline" onClick={onClose}>Cancel</button>
      </div>
    </div>
  );
};

export default AuthPromptModal; 