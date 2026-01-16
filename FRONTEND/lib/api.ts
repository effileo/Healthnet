import axios from "axios"
import Cookies from "js-cookie"

// Create an Axios instance
let baseURL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1/";

// Dynamic IP handling for network accessibility (Mobile Scans)
if (typeof window !== "undefined") {
    const hostname = window.location.hostname;
    // If the browser is accessing via an IP address (not localhost), update the API to use that same IP
    if (hostname !== "localhost" && hostname !== "127.0.0.1" && baseURL.includes("localhost")) {
        baseURL = baseURL.replace("localhost", hostname);
    }
}

console.log("🚀 API CONFIG: Base URL is:", baseURL);

const api = axios.create({
    baseURL,
    withCredentials: true,
    headers: {
        "Content-Type": "application/json",
    },
})

// Request interceptor: Attach Token
api.interceptors.request.use(
    (config) => {
        const token = Cookies.get("healthnet_token")
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }
        return config
    },
    (error) => {
        return Promise.reject(error)
    }
)

// Response interceptor: Handle Errors (e.g., 401 Unauthorized)
api.interceptors.response.use(
    (response) => response,
    (error) => {
        // If the error is 401 (Unauthorized), we might want to log out the user
        // However, since we can't easily access the Router here without hooks,
        // we'll leave it to the calling component to handle or use a global event.
        if (error.response && error.response.status === 401) {
            // Optional: Clear token if invalid
            Cookies.remove("healthnet_token")
            // We could also redirect using window.location here if strictly SPA-like behavior is desired
            // window.location.href = '/login';
        }
        return Promise.reject(error)
    }
)

export default api
