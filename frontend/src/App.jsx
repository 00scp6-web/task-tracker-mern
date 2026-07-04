import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import TaskForm from "./components/TaskForm";
import TaskCard from "./components/TaskCard";
import EmptyState from "./components/EmptyState";

import API from "./services/api";

function App() {

    const [tasks, setTasks] = useState([]);
    const [editingTask, setEditingTask] = useState(null);
    const [search, setSearch] = useState("");

    const fetchTasks = async () => {
        const res = await API.get("/");
        setTasks(res.data);
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const addTask = async (task) => {
        await API.post("/", task);
        fetchTasks();
    };

    const updateTask = async (task) => {
        await API.put(`/${task._id}`, task);
        setEditingTask(null);
        fetchTasks();
    };

    const deleteTask = async (id) => {
        await API.delete(`/${id}`);
        fetchTasks();
    };

    const filteredTasks = tasks.filter((task) =>
        task.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <>
            <Navbar />

            <div className="container">

                <TaskForm
                    onSubmit={editingTask ? updateTask : addTask}
                    editingTask={editingTask}
                />

                <input
                    type="text"
                    placeholder="Search tasks..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    style={{
                        width: "100%",
                        padding: "12px",
                        marginBottom: "20px",
                        borderRadius: "8px",
                        border: "1px solid #ccc"
                    }}
                />

                {
                    filteredTasks.length === 0
                    ? <EmptyState />
                    : filteredTasks.map((task) => (
                        <TaskCard
                            key={task._id}
                            task={task}
                            onDelete={deleteTask}
                            onEdit={setEditingTask}
                        />
                    ))
                }

            </div>
        </>
    );
}

export default App;