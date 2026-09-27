import { FaCloudUploadAlt } from "react-icons/fa";
import { useState } from "react";
import api from "../../services/api";

export default function UploadBox({
    image,
    setImage,
    setPrediction
}) {

    const [loading, setLoading] = useState(false);

    const handleFileChange = (e) => {

        if (e.target.files.length > 0) {

            setImage(e.target.files[0]);

            setPrediction(null);

        }

    };

    const handlePredict = async () => {

        if (!image) {

            alert("Please select an image first.");

            return;

        }

        setLoading(true);

        const formData = new FormData();

        formData.append("file", image);

        try {

            const response = await api.post(
                "/predict",
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data"
                    }
                }
            );

            setPrediction(response.data);

        }

        catch (err) {

            console.log(err);

            alert("Prediction Failed");

        }

        finally {

            setLoading(false);

        }

    };

    return (

        <div className="upload-box">

            <FaCloudUploadAlt className="upload-icon" />

            <h2>Upload Satellite Image</h2>

            <p>

                Supported Formats

                <br />

                <strong>.tif .tiff .png .jpg</strong>

            </p>

           <input
    id="fileInput"
    type="file"
    accept=".tif,.tiff,.png,.jpg,.jpeg"
    onChange={handleFileChange}
    hidden
/>

<label
    htmlFor="fileInput"
    className="upload-btn"
>
    📁 Choose Image
</label>

            {

                image &&

                <div className="selected-file">

                    ✅ {image.name}

                </div>

            }

            {

                image &&

                <button
                    className="predict-btn"
                    onClick={handlePredict}
                    disabled={loading}
                >

                    {

                        loading

                        ?

                        "Predicting..."

                        :

                        "🚀 Predict"

                    }

                </button>

            }

        </div>

    );

}