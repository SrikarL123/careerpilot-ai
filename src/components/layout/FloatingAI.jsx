import { motion } from 'framer-motion';
import { Bot } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function FloatingAI() {
  const navigate = useNavigate();
  return (
    <motion.button
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => navigate('/ai')}
      className="fixed bottom-6 right-6 w-13 h-13 rounded-2xl gradient-brand flex items-center justify-center shadow-2xl glow z-40 p-3.5"
      style={{ boxShadow: '0 0 30px rgba(99,102,241,0.5)' }}
    >
      <Bot className="w-6 h-6 text-white" />
      <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-400 rounded-full border-2 border-dark-950" />
    </motion.button>
  );
}
