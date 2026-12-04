import axios from 'axios';

export const getTodosFromServer = async ()=>{
    const response = await axios.get("https://jsonplaceholder.typicode.com/users/4/todos");
    return response.data;
}