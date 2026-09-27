 // StatsCard component
export default function StatsCard({
    title,
    value,
    color,
    icon
}) {

    return (

        <div
            className="stats-card"
            style={{
                borderTop:`5px solid ${color}`
            }}
        >

            <div className="stats-icon">

                {icon}

            </div>

            <h2>{value}</h2>

            <p>{title}</p>

        </div>

    );

}