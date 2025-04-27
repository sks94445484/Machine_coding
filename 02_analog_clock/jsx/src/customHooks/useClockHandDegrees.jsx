import { useState, useEffect } from 'react';

export function useClockHandDegrees() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timerId = setInterval(() => setTime(new Date()), 1000);

    return () => {
      clearInterval(timerId);
    };
  }, []);

  const getDegrees = (unit, maxUnits) => {
    // degrees for rotation in a circular (360-degree) clock face.
    // return (unit / maxUnits) * 360 + 90;
    return (unit / maxUnits) * 360; // for my modified code
  };
// console.log(time,time.getHours(),time.getMinutes(),time.getSeconds())
  const secondsDegrees = getDegrees(time.getSeconds(), 60);
  const minsDegrees = getDegrees(time.getMinutes(), 60);
  const hourDegrees = getDegrees(time.getHours()%12, 12); // 24hrs, eg 20 -> 20/12 = 360 + ...% 
  return { secondsDegrees, minsDegrees, hourDegrees };
}
