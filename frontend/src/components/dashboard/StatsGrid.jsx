 // StatsGrid component
import {
FaImage,
FaBullseye,
FaServer,
FaClock
} from "react-icons/fa";

import StatsCard from "./StatsCard";

export default function StatsGrid(){

return(

<div className="stats-grid">

<StatsCard

title="Images Processed"

value="820"

color="#2563eb"

icon={<FaImage/>}

/>

<StatsCard

title="Model Accuracy"

value="96.8%"

color="#10b981"

icon={<FaBullseye/>}

/>

<StatsCard

title="Backend"

value="ONLINE"

color="#f59e0b"

icon={<FaServer/>}

/>

<StatsCard

title="Avg Prediction"

value="0.48s"

color="#ef4444"

icon={<FaClock/>}

/>

</div>

);

}