import React, { useEffect, useState } from 'react';
import clsx from 'clsx';

type DialogState = 'fine' | 'warning' | 'neutral';

interface AnimatedDialogProps {
  message: string;
  state: DialogState;
  duration?: number; // in ms
  onClose?: () => void;
}

const stateStyles = {
  fine: {
    color: 'text-green-600',
    svg: (
      <svg className="w-12 h-12 text-green-500 animate-ping" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
        <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  warning: {
    color: 'text-red-600',
    svg: (
      <svg className="w-12 h-12 text-red-500 animate-bounce" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
        <path d="M12 8v4m0 4h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  neutral: {
    color: 'text-yellow-600',
    svg: (
      <svg className="w-12 h-12 text-yellow-500 animate-spin" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
        <path d="M12 8v4m0 4h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
};

export const AnimatedDialog: React.FC<AnimatedDialogProps> = ({ message, state, duration = 3000, onClose }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      onClose?.();
    }, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return (
    <div
      className={clsx(
        'fixed inset-0 z-50 flex items-center justify-center transition-opacity duration-500',
        visible ? 'opacity-100' : 'opacity-0 pointer-events-none'
      )}
    >
      <div
        className={clsx(
          'bg-white rounded-lg shadow-xl p-6 transform transition-all duration-500',
          visible ? 'scale-100 opacity-100' : 'scale-90 opacity-0',
          stateStyles[state].color
        )}
      >
        <div className="flex flex-col items-center space-y-4">
          {stateStyles[state].svg}
          <p className="text-lg font-medium text-center">{message}</p>
        </div>
      </div>
    </div>
  );
};
