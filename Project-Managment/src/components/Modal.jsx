import {forwardRef, useImperativeHandle,useRef} from "react"
import {createPortal} from "react-dom"
import Button from "./Button.jsx"

const Modal = forwardRef(function Modal({children,buttonCaption}, ref) {
    const dialogRef = useRef();
useImperativeHandle(ref, () => {
    return {
        open() {
            dialogRef.current.showModal();
        }
    }
});



    return createPortal(
        <dialog ref={dialogRef} className="backdrop:bg-stone-900 backdrop:bg-opacity-50 backdrop:backdrop-blur-sm backdrop:backdrop-filter backdrop:backdrop-invert backdrop:backdrop-saturate-200 backdrop:backdrop-hue-rotate-90 w-[30rem] rounded-md p-4"> 
            {children}
            <form method="dialog">
                <Button>{buttonCaption}</Button>
            </form>
        </dialog>,
        document.getElementById("modal-root")
    );

});

export default Modal;