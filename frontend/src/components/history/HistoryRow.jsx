import { FaDownload, FaTrash } from "react-icons/fa";
import api from "../../services/api";

export default function HistoryRow({
    id,
    original,
    prediction,
    date,
    time,
    coverage,
    refreshHistory,
}) {

    async function handleDelete() {

        const ok = window.confirm(
            "Are you sure you want to delete this prediction?"
        );

        if (!ok) return;

        try {

            await api.delete(`/history/${id}`);

            refreshHistory();

        }

        catch (err) {

            console.log(err);

            alert("Delete failed!");

        }

    }

    return (

        <tr>

            <td>

                <img
                    src={original}
                    alt="Original"
                    className="history-image"
                />

            </td>

            <td>

                <img
                    src={prediction}
                    alt="Prediction"
                    className="history-image"
                />

            </td>

            <td>{date}</td>

            <td>{time}</td>

            <td>{coverage}</td>

            <td>

                <a
                    href={prediction}
                    download
                    target="_blank"
                    rel="noreferrer"
                >

                    <button className="history-btn download">

                        <FaDownload />

                    </button>

                </a>

            </td>

            <td>

                <button
                    className="history-btn delete"
                    onClick={handleDelete}
                >

                    <FaTrash />

                </button>

            </td>

        </tr>

    );

}