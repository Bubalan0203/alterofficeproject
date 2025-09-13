import axios from 'axios';

const api = axios.create({
  baseURL: 'https://beta-api.itwcrm.com',
});

export default api;