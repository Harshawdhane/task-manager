import { useEffect, useState } from "react";
import "../Style/ListTask.css";
import { useNavigate } from "react-router-dom";


function ListTask() {

    const [taskData, setTaskData] = useState([]);
    const [selectedTasks, setSelectedTasks] = useState([])
    const [selectAll, setSelectALL] = useState(false)
    const navigate = useNavigate();

    useEffect(() => {
        getListData();
    }, []);

    const getListData = async () => {
        let list = await fetch("http://localhost:3200/tasks", {
            headers: {
                authorization: localStorage.getItem("token")
            }
        });
        list = await list.json();

        if (list.success) {
            setTaskData(list.result);
        }

        console.log(list);
    };

    const deleteTask = async (id) => {

        const confirmDelete = window.confirm("Are you sure you want to delete this task?");

        if (!confirmDelete) {
            return;
        }
        try {
            let response = await fetch(`http://localhost:3200/delete/${id}`, {
                method: "DELETE",
                headers: {
                    authorization: localStorage.getItem("token")
                }
            });
            response = await response.json();


            if (response.success) {
                getListData();
            }
            console.log(response);
        } catch (error) {
            console.log('Delete error:', error);

        }


    }

    const handleCheckbox = (id, checked) => {
        if (checked) {
            const updatedTasks = [...selectedTasks, id];
            setSelectedTasks(updatedTasks);

            if (updatedTasks.length === taskData.length) {
                setSelectAll(true);
            }
        } else {
            const updatedTasks = selectedTasks.filter(taskId => taskId !== id);

            setSelectedTasks(updatedTasks);

            setSelectAll(false);
        }

    }

    const handleSelectAll = (checked) => {
        if (checked) {
            setSelectALL(checked)
            setSelectedTasks(taskData.map(item => item._id));
        } else {
            setSelectALL(false)
            setSelectedTasks([]);


        }
    }

    const handleDeleteSelected = async () => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete all selected tasks?"
        );

        if (!confirmDelete) {
            return;
        }

        if (selectedTasks.length === 0) {
            return;
        }

        const response = await fetch("http://localhost:3200/delete-multiple", {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                authorization: localStorage.getItem("token")
            },
            body: JSON.stringify({
                ids: selectedTasks
            })
        });

        const result = await response.json();

        if (result.success) {
            getListData();
            setSelectedTasks([]);
            setSelectAll(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    return (
        <div className="table-container">

            <div className="table-actions">
                <button
                    className="logout-btn"
                    onClick={handleLogout}
                >
                    Logout
                </button>
                <button
                    className="delete-selected-btn"
                    disabled={selectedTasks.length === 0}
                    onClick={handleDeleteSelected}
                >
                    Delete Selected
                </button>
            </div>

            <table className="task-table">

                <thead>
                    <tr>
                        <th>
                            <input
                                type="checkbox"
                                checked={selectAll}
                                onChange={(e) => handleSelectAll(e.target.checked)}
                            />
                        </th>
                        <th>S.No</th>
                        <th>Title</th>
                        <th>Description</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>

                    {
                        taskData.map((item, index) => (

                            <tr key={item._id}>
                                <td>
                                    <input type="checkbox"
                                        checked={selectedTasks.includes(item._id)}
                                        onChange={(e) => handleCheckbox(item._id, e.target.checked)} />
                                </td>
                                <td>{index + 1}</td>
                                <td>{item.title}</td>
                                <td>{item.description}</td>
                                <td className="action-buttons">
                                    <button
                                        className="edit-btn"
                                        onClick={() => navigate(`/update/${item._id}`)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="delete-btn"
                                        onClick={() => deleteTask(item._id)}
                                    >
                                        Delete
                                    </button>
                                </td>



                            </tr>

                        ))
                    }

                </tbody>

            </table>

        </div>
    );
}

export default ListTask;