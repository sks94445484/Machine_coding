import React, { useState, useEffect, useRef } from 'react';

const Stopwatch = () => {
  const [time, setTime] = useState(0); // in milliseconds
  const [isRunning, setIsRunning] = useState(false);
  const timerRef = useRef(null);

  // Format time to HH:MM:SS:MS
  const formatTime = (ms) => {
    // ms= 456*19567000
    const milliseconds = Math.floor((ms % 1000)/10);  //Math.floor((ms % 1000) / 10);
    const seconds = Math.floor((ms / 1000)%60); //Math.floor((ms / 1000) % 60);
    const minutes = Math.floor((ms/(60*1000))%60) //Math.floor((ms / 60_000) % 60);
    const hours = Math.floor((ms/(60_000*12))%12)            //Math.floor(ms / 3_600_000);

    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(milliseconds).padStart(2, '0')}`;
  };

  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setTime((prevTime) => prevTime + 10); // just adding 10 to the time, use the same number in interval.
      }, 10); // 10 - for each 10 milli seconds, 1000 - for each seconds     --| 1 -milie second wont work as expeted because, 
      // browser can't render or update at each millie secong, it can only throttle upto 4 - 10 ms for for browser painting and layout work.
      // alternative in this case is using of animation frame for smooth
    } 
    // else {
    //   clearInterval(timerRef.current);
    // }

    return () => clearInterval(timerRef.current);
  }, [isRunning]);

  const handleStart = () => setIsRunning(true);
  const handlePause = () => setIsRunning(false);
  const handleReset = () => {
    setIsRunning(false);
    setTime(0);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.time}>{formatTime(time)}</h1>
      <div style={styles.buttons}>
        <button onClick={handleStart} disabled={isRunning} style={styles.button}>Start</button> {/*default button is also having disabled*/}
        <button onClick={handlePause} disabled={!isRunning} style={styles.button}>Pause</button>
        <button onClick={handleReset} style={styles.button}>Reset</button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    textAlign: 'center',
    marginTop: '50px',
    fontFamily: 'monospace',
  },
  time: {
    fontSize: '48px',
  },
  buttons: {
    marginTop: '20px',
  },
  button: {
    margin: '0 10px',
    padding: '10px 20px',
    fontSize: '16px',
    cursor: 'pointer'
  }
};

export default Stopwatch;