import {useRef,forwardRef,useImperativeHandle} from 'react';

const MsgDialog = forwardRef(function MsgDialog({children,classname},ref){
    const dialogRef = useRef();

    useImperativeHandle(ref,() => ({
        open : () => dialogRef.current.showModal(),
    }));

    return(
        <dialog ref = {dialogRef} className = {classname}>
            <p>{children}</p>
            <form method = "dialog">
                <button>close</button>
            </form>
        </dialog>
    );
});

export default MsgDialog;