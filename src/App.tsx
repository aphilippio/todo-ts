 import { useState } from 'react'

import './App.css'
 import Task from "./components/Task.tsx";

function App() {

    const [tasks, setTasks] = useState<string[]>([]);


    const deleteTask = (index:number) => {
        const tasksCopy = [...tasks]
        tasksCopy.splice(index, 1);
        setTasks(tasksCopy);
    }

    const addTask=()=>{
        setTasks([...tasks,'New task'])
    }

    const editTask = (index:number,value:string)=>{
        const taskCopy =[...tasks]
        taskCopy[index] = value;
        setTasks(taskCopy);
    }


    return (
        <div className={'field'}>
            <button onClick={addTask} className = {'btn new'}>Add Task</button>
            {tasks.map((task, index) => <Task
                position={index}
                remove ={deleteTask}
                edit ={editTask}
                key={index}
            >{task}
            </Task>)}
        </div>
    )
}

export default App
