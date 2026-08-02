import { useState } from "react";
import "../Style/TaskForm.css";
import { useParams, useNavigate } from "react-router-dom";
import { useEffect } from "react";

function UpdateTask() {

    const naviagte = useNavigate();

    const params = useParams()
    console.log(params.id)

    const [taskData, setTaskData] = useState({
        title: "",
        description: ""
    })

    useEffect(() => {
        getTask()
    }, [])

    const getTask = async () => {
        let result = await fetch(`http://localhost:3200/task/${params.id}`);
        result = await result.json();
        if (result.success) {
            setTaskData(result.result);
        }

    }

    const handleUpdateTask = async (e) => {
        e.preventDefault();

        let result = await fetch(`http://localhost:3200/update/${params.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                authorization: localStorage.getItem("token")
            },
            body: JSON.stringify({
                title: taskData.title,
                description: taskData.description
            })
        })
        result = await result.json();
        if (result.success) {
            console.log("task updated")
        }
        if (result.success) {
            naviagte('/')
        }
    }

    return (
        <form className="task-form" onSubmit={handleUpdateTask}>

            <label>Title</label>
            <input
                type="text"
                placeholder="Enter task title"
                value={taskData.title}
                onChange={(e) =>
                    setTaskData({
                        ...taskData,
                        title: e.target.value
                    })
                }
            />

            <label>Description</label>

            <textarea
                rows="5"
                placeholder="Enter task description"
                value={taskData.description}
                onChange={(e) =>
                    setTaskData({
                        ...taskData,
                        description: e.target.value
                    })
                }
            ></textarea>

            <button type="submit">
                Update Task
            </button>

        </form>
    );
}

export default UpdateTask;