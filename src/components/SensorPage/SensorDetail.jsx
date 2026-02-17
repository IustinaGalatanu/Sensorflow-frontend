import "./SensorDetail.css";
export default function SensorDetail({sensor}) {

    return(
       
        <div className="sensor-detail">
            <p>id:{sensor.id}</p>
            <p>name:{sensor.name}</p>
            <p>location:{sensor.location}</p>
        </div>

    );
}