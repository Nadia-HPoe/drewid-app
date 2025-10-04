'use client'
import React, { useState } from 'react';
import styles from './form.module.css';
import QrReader from '../QrReader/QrReader';

const Form: React.FC = () => {
  const [showScanner, setShowScanner] = useState(false);

  const openScanner = () => setShowScanner(true);
  const closeScanner = () => setShowScanner(false);

  const [inputValue, setInputValue] = useState('');
  const [savedNumbers, setSavedNumbers] = useState<number[]>([]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (/^\d*$/.test(val)) {
      setInputValue(val);
    }
  };

  const handleSave = () => {
    if (inputValue !== '') {
      setSavedNumbers(prev => [...prev, Number(inputValue)]);
      setInputValue('');
    }
  };

  return (
    <div className={styles.container}>
      <button onClick={openScanner} className={styles.button}>
        Scan QR-Code
      </button>

      {/* Рендерим сканер условно */}
      {showScanner && (
        <div>
          <QrReader />
          <button onClick={closeScanner} style={{ marginTop: '0.5rem' }}>
            Close
          </button>
        </div>
      )}
      <input
        type="text"
        value={inputValue}
        onChange={handleInputChange}
        placeholder="Enter your numbers"
        className={styles.input}
      />


      <button onClick={handleSave} className={styles.button}>
        Save
      </button>

      <div>
        <h3>Saved numbers</h3>
        <ul className={styles.savedList}>
          {savedNumbers.map((num, idx) => (
            <li key={idx} className={styles.savedItem}>
              {num}
            </li>
          ))}
        </ul>
        <div className={styles.buttons}>
          <button className={styles.button}>Save as file</button>
          <button className={styles.button}>Clear all</button>
        </div>
      </div>
    </div>
  );
};

export default Form;
