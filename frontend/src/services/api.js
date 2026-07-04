import axios from "axios";

const API = axios.create({
    baseURL: "https://task-tracker-mern-xvus.onrender.com/api/tasks"
});

export default API;