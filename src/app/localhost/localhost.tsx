import axios from 'axios';

//URL pour recuperer les requetes dans le backend
const localhost = axios.create({
  baseURL: 'http://localhost:8000/',
  headers: {
    'Content-Type': 'application/json',
  },
});

export default localhost;

export const BASE_URL = "http://127.0.0.1:8000";