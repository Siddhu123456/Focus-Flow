import {useRef,useState} from 'react'
import { useDispatch, useSelector} from 'react-redux'

import {addTask} from '../../slices/TasksSlice.jsx'

import MsgDialog from './MsgDialog.jsx'

export default function CreateTask(){

    const [dialogState,setDialogState] = useState({
        classname : "",
        content : ""
    });

    const dialogRef = useRef();

    const tasksState = useSelector((state) => state.tasks);

    const dispatch = useDispatch();

    const titleRef = useRef();
    const descriptionRef = useRef();
    const selectionRef = useRef();


    function handleAddTask(){
        if(titleRef.current.value === ""){
            setDialogState((prevState) => {
                return {
                    ...prevState,
                    classname : "fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 h-[140px] w-[200px] bg-red-200 shadow-[0_4px_12px_rgba(0,0,0,0.25)] border border-gray-300 px-3 rounded-lg text-green-900 text-center py-5 font-bold",
                    content : "The title field was Empty!"
                }
            }
            );
            dialogRef.current.open();
            return;
        }
        dispatch(
            addTask(
                {
                    title : titleRef.current.value,
                    description : descriptionRef.current.value,
                    priority : selectionRef.current.value
                }
            )
        );
        console.log(selectionRef.current.value);
        titleRef.current.value = "";
        descriptionRef.current.value = "";
        setDialogState((prevState) => {
            return {
                ...prevState,
                classname : "fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 items-center h-[140px] w-[400px] bg-green-200 shadow-[0_4px_12px_rgba(0,0,0,0.25)] border border-gray-300 px-3 py-5 rounded-lg text-green-900 text-center font-bold",
                content : "The Task is Added SuccessFully!"
            }
        }
        );
        dialogRef.current.open();
    }

    console.log(tasksState);

    return(
        <>  
            <MsgDialog ref = {dialogRef} classname = {`${dialogState.classname} !w-[400px] max-w-[90vw]`}>
                {dialogState.content}
            </MsgDialog>
            <div className="bg-stone shadow-[0_4px_12px_rgba(0,0,0,0.25)] z-50 p-4 rounded-lg mt-5.5 w-full flex flex-col items-start border border-gray-300 px-3">
                <h2 className = "text-2xl text-left ml-3.5">Create New Task</h2>
                <p className = "text-stone-400 text-left ml-3.5">Add a new task to your list</p>

                <input 
                    ref = {titleRef}
                    type = "text" 
                    placeholder = "Task Title" 
                    className = "w-6xl m-3.5 text-left border bg-stone-100 border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
                />
                <textarea 
                    ref = {descriptionRef}
                    placeholder = "Task Description(optional)"
                    className = "w-6xl h-30 m-3.5 text-left bg-stone-100 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
                />
                <select 
                    ref = {selectionRef}
                    className = "w-6xl m-3.5 bg-stone-100 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
                >
                    <option value = '1'>Low Priority</option>
                    <option value = '2'>Medium Priority</option>
                    <option value = '3'>High Priority</option>
                </select>

                <button 
                    onClick = {handleAddTask}
                    className = "text-white !bg-blue-500 px-4 py-2 rounded hover:bg-sky-500 ml-3.5 mt-1.5"
                >
                        Add Task +
                </button>
            </div>
        </>
    );
}