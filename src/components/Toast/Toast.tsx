import { useEffect, useState } from 'react';
import styles from './Toast.module.css';
import type { ToastProps } from './Toast.types';

export const Toast: React.FC<ToastProps> = ({
  message,
  type = 'info',
  duration = 3000,
  closable = false,
  onClose,
}) => {
  const [isClosing, setIsClosing] = useState(false);
  const [visible, setVisible] = useState(true);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setVisible(false);
      onClose?.();
    }, 400);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      handleClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration]);

  if (!visible) return null;

  return (
    <div
      className={`${styles.toast} ${styles[type]} ${isClosing ? styles.closing : ''}`}
      style={{ '--duration': `${duration}ms` } as React.CSSProperties}
    >
      <span>{message}</span>
      {closable && (
        <button className={styles.close} onClick={handleClose}>
          ×
        </button>
      )}
    </div>
  );
};
