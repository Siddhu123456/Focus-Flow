import CreateTask from './CreateTask.jsx';
import Heading from '../Heading.jsx'

export default function ManageTasks() {
    return (
        <>
            <Heading title = "Task Management" description = "Organize and Track your productivity goals!"/>
            <CreateTask />
        </>
    );
}
