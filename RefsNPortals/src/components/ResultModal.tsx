import type { RefObject } from "react";
import { createPortal } from "react-dom";

export default function ResultModal({ ref, timePassed, targetTime, handleReset}: {ref:RefObject<HTMLDialogElement|null>,timePassed: number, targetTime: number, handleReset: () => void}) {
    let result: string = timePassed >= (targetTime * 1000) ? "lost" : "won";
    console.log(timePassed, targetTime * 1000, result);

    return createPortal(
        <>
            <dialog className="result-modal" ref={ref}>
                <h2> You {result}</h2>
                <p>The target time was {targetTime}</p>
                <p> you stopped with {targetTime*1000 - timePassed} seconds left</p>
                <form method="dialog" onSubmit={handleReset}>
                    <button>close</button>
                </form>
            </dialog>
        </>,
        document.getElementById("modal") as HTMLElement
    )
}