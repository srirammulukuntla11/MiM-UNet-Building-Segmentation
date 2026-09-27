import { useEffect, useState } from "react";
import api from "../../services/api";
import HistoryRow from "./HistoryRow";

export default function HistoryTable() {

    const [history, setHistory] = useState([]);

    async function loadHistory() {

        try {

            const response = await api.get("/history");

            setHistory(response.data);

        }

        catch (err) {

            console.log(err);

        }

    }

    useEffect(() => {

        loadHistory();

    }, []);

    if (history.length === 0) {

        return (

            <div
                style={{
                    background: "white",
                    padding: "40px",
                    borderRadius: "15px",
                    textAlign: "center",
                    fontSize: "22px",
                    marginTop: "30px"
                }}
            >

                📂 No Prediction History Available

            </div>

        );

    }

    return (

        <table className="history-table">

            <thead>

                <tr>

                    <th>Original</th>

                    <th>Prediction</th>

                    <th>Date</th>

                    <th>Time</th>

                    <th>Coverage</th>

                    <th>Download</th>

                    <th>Delete</th>

                </tr>

            </thead>

            <tbody>

                {

                    history.map(item => (

                        <HistoryRow

                            key={item.id}

                            id={item.id}

                            original={item.original}

                            prediction={item.prediction}

                            date={item.date}

                            time={item.time}

                            coverage={item.coverage}

                            refreshHistory={loadHistory}

                        />

                    ))

                }

            </tbody>

        </table>

    );

}