import { useState } from "react";

const Todo = () => {
  const [task, setTask] = useState("");
  const [allusers, setAllusers] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();
    setAllusers([...allusers, task]);
    setTask("");
    console.log(task);
  };

  const deleteHandler = (index) => {
    const updatedUsers = allusers.filter((_, i) => i !== index);
    setAllusers(updatedUsers);
  };

  return (
    <div className="container">
      <div className="content">
        <div className="heading">
          <h1>To Do List</h1>
        </div>
        <form
          onSubmit={(e) => {
            submitHandler(e);
          }}
        >
          <input
            type="text"
            placeholder="Enter new task"
            required
            value={task}
            onChange={(e) => {
              setTask(e.target.value);
            }}
          />
          <button>ADD</button>
        </form>
        <div className="task-list">
          {allusers.map((elem, idx) => {
            return (
              <div key={idx} className="content2">
                <h1>{elem}</h1>
                <button onClick={()=>{
                  deleteHandler(idx)
                }}>DELETE</button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Todo;
