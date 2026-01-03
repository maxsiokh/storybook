import { useState } from 'react';
import styles from './Input.module.css';
import type { InputProps } from './Input.types';

export const Input: React.FC<InputProps> = ({
  value,
  onChange,
  type = 'text',
  placeholder,
  clearable = false,
  disabled = false,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === 'password';
  const inputType = isPassword && showPassword ? 'text' : type;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  const handleClear = () => {
    onChange('');
  };

  return (
    <div className={styles.wrapper}>
      <input
        className={styles.input}
        type={inputType}
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        disabled={disabled}
      />
      <div className={styles.actions}>
        {clearable && value && !disabled && (
          <button type='button' className={styles.clear} onClick={handleClear}>
            ×
          </button>
        )}

        {isPassword && !disabled && value && (
          <button
            type='button'
            className={styles.toggle}
            onClick={() => setShowPassword((prev) => !prev)}
          >
            {showPassword ? '🙈' : '👁'}
          </button>
        )}
      </div>
    </div>
  );
};
