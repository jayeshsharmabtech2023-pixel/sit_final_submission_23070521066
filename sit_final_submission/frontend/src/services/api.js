import axios from 'axios';
const api = axios.create({ baseURL: '' }); // proxy via vite
export default api;