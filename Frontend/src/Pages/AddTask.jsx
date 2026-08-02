import AddTaskForm from "../Components/AddTaskForm";
import "../Style/AddTask.css";

function AddTask() {
  return ( 
    <div className="task-card">
      <h2>Add New Task</h2>
      <AddTaskForm />
    </div>

   );
}

export default AddTask;