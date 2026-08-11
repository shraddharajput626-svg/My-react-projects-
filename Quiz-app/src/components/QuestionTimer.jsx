import { useState,useEffect } from 'react';



export default function QuestionTimer({ timeOut,onTimeOut,mode }) {
    const [remainingTime, setRemainingTime] = useState(timeOut);

    useEffect(() => {
        const timeoutId = setTimeout(onTimeOut, timeOut);
        return () => clearTimeout(timeoutId);
    },[timeOut,onTimeOut]);
        

    useEffect(() => { // Start the countdown timer
        const intervalId = setInterval(() => {
            setRemainingTime((prevTime) => prevTime - 100);
        }, 100);

        return () => clearInterval(intervalId);

  
    },[]);
  
    return (
        <progress id="question-time" value={remainingTime} max={timeOut} className={mode}></progress>
    )
}