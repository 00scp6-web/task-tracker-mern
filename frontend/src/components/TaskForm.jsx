import { useEffect, useState } from "react";

function TaskForm({ onSubmit, editingTask }) {

    const [task, setTask] = useState({
        title: "",
        description: "",
        status: "Pending",
        priority: "Medium"
    });

    useEffect(() => {
        if(editingTask){
            setTask(editingTask);
        }
    }, [editingTask]);

    const handleChange = (e) => {
        setTask({
            ...task,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if(!task.title.trim()){
            alert("Task title is required");
            return;
        }

        if(!task.description.trim()){
            alert("Description is required");
            return;
        }

        onSubmit(task);

        if(!editingTask){
            setTask({
                title:"",
                description:"",
                status:"Pending",
                priority:"Medium"
            });
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            style={{
                background:"white",
                padding:"20px",
                marginBottom:"20px",
                borderRadius:"10px"
            }}
        >

            <input
                type="text"
                name="title"
                value={task.title}
                placeholder="Task Title"
                onChange={handleChange}
                style={{
                    width:"100%",
                    padding:"10px",
                    marginBottom:"10px"
                }}
            />

            <input
                type="text"
                name="description"
                value={task.description}
                placeholder="Description"
                onChange={handleChange}
                style={{
                    width:"100%",
                    padding:"10px",
                    marginBottom:"10px"
                }}
            />

            <select
                name="status"
                value={task.status}
                onChange={handleChange}
                style={{
                    width:"100%",
                    padding:"10px",
                    marginBottom:"10px"
                }}
            >
                <option>Pending</option>
                <option>Completed</option>
            </select>

            <select
                name="priority"
                value={task.priority}
                onChange={handleChange}
                style={{
                    width:"100%",
                    padding:"10px",
                    marginBottom:"10px"
                }}
            >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
            </select>

            <button
                type="submit"
                style={{
                    padding:"10px 20px",
                    background:"#2563eb",
                    color:"white",
                    border:"none"
                }}
            >
                {
                    editingTask
                    ? "Update Task"
                    : "Add Task"
                }
            </button>

        </form>
    );
}

export default TaskForm;