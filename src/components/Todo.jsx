import React, { useState } from 'react'

const Todo = () => {

  const [task, setTask] = useState("")
  const [tasks, setTasks] = useState([])

  const handleAdd = () =>{
    if(task.trim==="") return;
    setTasks([...tasks, task]);
    setTask("")
  }


  return (
    <div className='todomain font-sans'>
      <div className="content">
        <div className="heading">
          <h1 className='text-3xl'>To Do List</h1>
        </div>
        <div className='input'>
          <input type="text" placeholder='Add New Task'
          value={task}
          onChange={(e)=>setTask(e.target.value)}
          />
          <button onClick={handleAdd}>ADD</button>
        </div>
        <ul className="mt-5 w-full">
          {tasks.map((item, index) => (
            <li
              key={index}
              className="bg-white p-3 rounded-xl mb-2 flex justify-between"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default Todo