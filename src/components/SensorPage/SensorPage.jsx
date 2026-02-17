import SensorDetail from "./SensorDetail"
import { getAll } from "../../services/sensorService";
import { useState,useEffect } from "react";



export default function SensorPage(){
    const [searchId, setSearchId]=useState("")
    const [sensors, setSensors] = useState([])
    const [filteredSensors, setFilteredSensors] = useState([])

    useEffect(() => {
        getAll().then(data => {
            setSensors(data);
            setFilteredSensors(data);
        });
    },[])

    useEffect(() => {
        let filtrSensors;
        if(searchId === "") {
            filtrSensors = sensors;
        } else {
            filtrSensors = sensors.filter(sensor => sensor.id == searchId);
        }
        setFilteredSensors(filtrSensors);
    }, [searchId])

    useEffect(() => {
        console.log(sensors);
    }, [sensors])
   
    function updateSearchId(e){
        setSearchId(e.target.value)
    }
    
    return (
        <>
       
            <h1>View All Sensors</h1>
            <label>Search by id: </label>
            <input value={searchId} onChange={updateSearchId} placeholder="e.g. 2"></input>
            {filteredSensors.length === 0 ? <p>No sensors with this id</p> : filteredSensors.map(sensor => <SensorDetail key={sensor.id} sensor={sensor}/>)}

         </>


    );
}