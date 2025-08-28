import {useSelector} from 'react-redux'

import Heading from '../Heading.jsx'
import TasksDisplay from './TasksDisplay.jsx'

const divClass = "h-35 w-40 bg-stone shadow-[0_4px_12px_rgba(0,0,0,0.25)] border border-gray-300 px-3 rounded-lg text-center py-5 font-bold";

export default function Home(){

    const tasksState = useSelector((state) => state.tasks);

    return(
        <>
            <Heading title = "Welcome to FocusFlow" description = "Your productivity DashBoard"/>
            <div className = "flex gap-50 bg-white p-5">
                <div className = {divClass}>
                    <p>Total Tasks</p>
                    <h1>{tasksState.taskCount}</h1>
                </div>
                <div className = {divClass}>
                    <p>Finished Tasks</p>
                    <h1>{tasksState.completedTasks}</h1>
                </div>
                <div className = {divClass}>
                    <p>Pending Tasks</p>
                    <h1>{tasksState.taskCount - tasksState.completedTasks}</h1>
                </div>
            </div>

            <TasksDisplay tasks = {tasksState.tasks}/>
        </>
    );
}