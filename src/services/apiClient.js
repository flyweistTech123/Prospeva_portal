import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'https://mr-prospera-backend-kza5.onrender.com/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
});

// ... interceptors ...

// THIS LINE IS CRUCIAL
export default apiClient; 