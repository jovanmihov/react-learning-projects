import { useRef, useState } from "react";
import ResultModal from "./ResultModal";


export default function TimerChallenge({title, targetTime}: {title: string, targetTime: number}) {
    const [timePassed, setTimePassed] = useState(0);

    const timer = useRef<ReturnType<typeof setInterval> | null>(null);
    const dialog = useRef<HTMLDialogElement|null>(null);

    function handleStart(){

        timer.current = setInterval(() => {
            setTimePassed((prev) => {
                const updatedTime = prev + 10;

                if (updatedTime >= (targetTime * 1000)) {
                    clearInterval(timer.current!);
                    timer.current = null;
                    dialog.current?.showModal();
                }

                return updatedTime;
            });
        }, 10)
    }

    function handleStop(){
        if (timer.current) {
            dialog.current?.showModal();
            clearInterval(timer.current);
            timer.current = null;
        }
    }

    function handleReset(){
        setTimePassed(0);
    }

    return(
        <>
        <ResultModal ref={dialog} timePassed={timePassed} targetTime={targetTime} handleReset={handleReset} />
        <section className="challenge">
            <h2>{title}</h2>
            <p className="challenge-time">{targetTime} second{targetTime>1? 's': ""}</p>
            <p>
                <button onClick={timer.current? handleStop :handleStart}>{timer.current? 'stop': 'start'} challenge</button>
            </p>
        </section> 
       </>
    )
}