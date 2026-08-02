import UpdateTask from "../Components/UpdateTask";
import "../Style/AddTask.css";

function UpdateTaskPage() {
    return (
        <div className="task-card">
            <h2>Update Task</h2>
            <UpdateTask />
        </div>
    );
}

export default UpdateTaskPage;