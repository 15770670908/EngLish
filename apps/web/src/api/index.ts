import axios from 'axios'
const api = axios.create({
    baseURL: 'http://localhost:30000',
    timeout: 10000
})