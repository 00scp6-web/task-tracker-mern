import axios from "axios";

export default axios.create({
    baseURL: "https://task-tracker-mern-xvus.onrender.com/api/tasks"
});