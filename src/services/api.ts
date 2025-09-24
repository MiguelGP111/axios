import axios from "axios";

const api= axios.create({
    baseURL:'', //Here write replit´s url (API REST FULL)
    headers:{"Content-Type":"aplication/json"},
    timeout: 15000,
});

export default api