import {useRef,forwardRef,useImperativeHandle} from 'react';

import {useDispatch} from 'react-redux'

import {deleteTask} from '../../slices/TasksSlice.jsx'


const MarkFinishDialog = forwardRef(function MarkFinishDiaglog({title},ref){
    const dialogRef = useRef();

    useImperativeHandle(ref,() => ({
        open : () => dialogRef.current.showModal(),
    }));

    function handleNoClick(){
        dialogRef.current.close()
    }

    const dispatcher = useDispatch();

    function handleConfirmClick(title){
        dispatcher(deleteTask(title));
        dialogRef.current.close();
    }

    return(
        <dialog ref = {dialogRef} className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-lg p-6 border border-gray-300 shadow-lg bg-white !w-fit max-w-[90vw]">
            <h1>{title}</h1>
            <p className="text-lg font-semibold mb-4 text-center">Mark the Task Finished!!!!</p>
            <div className="flex justify-center gap-4">
                <button
                    className="px-4 py-2 rounded-md border border-gray-400 text-red-700 hover:bg-gray-100 transition"
                    onClick={handleNoClick}
                >
                    No
                </button>
                <button
                    className="px-4 py-2 rounded-md bg-blue-600 text-green-700 hover:bg-blue-700 transition"
                    onClick={() => handleConfirmClick(title)}
                >
                    confirm
                </button>
            </div>
        </dialog>
    );
});

export default MarkFinishDialog;