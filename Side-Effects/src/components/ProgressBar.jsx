import { useEffect, useState } from 'react';


export default function ProgressBar({TIMER}) {

      const [remainingTime, setRemainingTime] = useState(TIMER); // 3 seconds in milliseconds
    
      useEffect(() => {
        const interval = setInterval(() => {
          setRemainingTime(prevTime => prevTime - 10); // Decrease remaining time by 10 milliseconds
        }, 10);
    
        return () => {
          clearInterval(interval);
        };
      }, []);
    
    return  <progress max={TIMER} value={remainingTime} />

}