import {useNavigate} from 'react-router-dom'
import {useRef,useState} from 'react'

import MarkFinishDialog from './MarkFinishDialog.jsx'

export default function TasksDisplay({tasks}){

    const [dialogTitle,setDialogTitle]  = useState('');

    const dialogRef = useRef();

    const navigate = useNavigate();

    const getPriority = (priority) => {
        switch(priority) {
            case '3': return 'text-red-600 bg-red-100 border border-red-200';
            case '2': return 'text-orange-600 bg-orange-100 border border-orange-200';
            case '1': return 'text-green-600 bg-green-100 border border-green-200';
        }
    }

    function handleTaskClick(title){
        setDialogTitle(title);
        dialogRef.current.open();
    }

    function handleAddTask(){
        navigate('/tasks');
    }

    let content =   <ul>
                        {tasks.map((task,index) => (
                            <li onClick = {() => handleTaskClick(task.title)} key = {index} className = "flex gap-5 w-full bg-sky-50 h-fit p-4 border border-sky-200 rounded-lg items-center">
                                <div className = "gap-1 text-left w-3xl overflow-x-auto">
                                    <p className = "text-2xl text-stone-500 text-left">{task.title}</p>
                                    <p>{task.description == '' ? "No Description" : task.description}</p>
                                </div>
                                <div className = {`flex py-2 px-3 text-2xl text-center ${getPriority(task.priority)} rounded-lg h-14`}>
                                    {task.priority === '1' && "Low"}
                                    {task.priority === '2' && "Medium"}
                                    {task.priority === '3' && "High"}
                                </div>
                            </li>
                        ))}
                    </ul>;

    if(tasks.length === 0){
        content = <div>
                    <p className = "mt-15 text-3xl">No tasks</p>
                    <button 
                        className = "text-white !bg-blue-500 px-4 py-2 rounded hover:bg-sky-500 mt-1.5"
                        onClick = {handleAddTask}
                    >
                        + Add Task
                    </button>
                </div>
    }

    return(
        <>
            <MarkFinishDialog ref = {dialogRef} title = {dialogTitle}>

            </MarkFinishDialog>
            <div className = "h-70 bg-sky-100 rounded-lg border border-sky-200 p-5 overflow-y-auto">
                {content}
            </div>
        </>
        
    );  
}