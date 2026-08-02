import { useState } from "react";
import "../Style/TaskForm.css";
import { useNavigate } from "react-router-dom";

function AddTaskForm() {
    const [taskData, setTaskData] = useState({
        title: '',
        description: ''

    });
    const navigate = useNavigate();
    const handleTaskData = async function (e) {
        e.preventDefault();
        console.log(taskData)
        let result = await fetch('http://localhost:3200/add-task', {
            method: "Post",
            body: JSON.stringify(taskData),
            headers: {
                'Content-Type': 'application/Json',
                authorization: localStorage.getItem("token")
            }
        })
        result = await result.json();
        if (result.success) {
            console.log("new task added");
            navigate('/')

        }
    }
    return (
        <form className="task-form" >
            <label htmlFor="">Title</label>
            <input onChange={(e) => setTaskData({ ...taskData, title: e.target.value })}
                type="text"
                placeholder="Enter task title"
            />
            <label htmlFor="">Description</label>
            <textarea onChange={(e) => setTaskData({ ...taskData, description: e.target.value })}
                rows="5"
                placeholder="Enter task description"
            ></textarea>

            <button onClick={handleTaskData} type="submit">Add Task</button>
        </form>
    );
}

export default AddTaskForm;