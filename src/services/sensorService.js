import axios from "axios";

export async function getAll(){
    const respone=await axios.get("http://localhost:8080/api/sensors");
    console.log(respone.data);
    return respone.data;
}
