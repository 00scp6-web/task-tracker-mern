function TaskCard({
    task,
    onDelete,
    onEdit
}) {

    const statusColor =
        task.status === "Completed"
            ? "#16a34a"
            : "#f59e0b";

    const priorityColor =
        task.priority === "High"
            ? "#dc2626"
            : task.priority === "Medium"
            ? "#2563eb"
            : "#16a34a";

    return (
        <div
            style={{
                background: "white",
                padding: "20px",
                marginBottom: "15px",
                borderRadius: "12px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                transition: "0.3s"
            }}
        >
            <h2 style={{ marginBottom: "10px" }}>
                {task.title}
            </h2>

            <p style={{ marginBottom: "10px" }}>
                {task.description}
            </p>

            <div style={{ marginBottom: "10px" }}>
                <span
                    style={{
                        background: statusColor,
                        color: "white",
                        padding: "5px 10px",
                        borderRadius: "20px",
                        marginRight: "10px"
                    }}
                >
                    {task.status}
                </span>

                <span
                    style={{
                        background: priorityColor,
                        color: "white",
                        padding: "5px 10px",
                        borderRadius: "20px"
                    }}
                >
                    {task.priority}
                </span>
            </div>

            <button
                onClick={() => onEdit(task)}
                style={{
                    background: "#2563eb",
                    color: "white",
                    border: "none",
                    padding: "8px 15px",
                    marginRight: "10px",
                    borderRadius: "5px",
                    cursor: "pointer"
                }}
            >
                Edit
            </button>

            <button
    onClick={() => onDelete(task._id)}
    style={{
        background: "#1f2937",
        color: "white",
        border: "none",
        padding: "8px 15px",
        borderRadius: "5px",
        cursor: "pointer"
    }}
>
    Delete
</button>
        </div>
    );
}

export default TaskCard;