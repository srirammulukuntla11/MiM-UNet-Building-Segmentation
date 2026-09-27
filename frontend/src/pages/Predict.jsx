import { useState } from "react";

import UploadBox from "../components/prediction/UploadBox";


export default function Predict() {

    const [image, setImage] = useState(null);
    const [prediction, setPrediction] = useState(null);

    return (

        <>

            <h1 className="page-title">
                🛰 AI Prediction
            </h1>

            <div className="predict-top">

                <UploadBox
                    image={image}
                    setImage={setImage}
                    setPrediction={setPrediction}
                />

             

            </div>

            {
                prediction &&

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "30px",
                        marginTop: "30px"
                    }}
                >

                    <div
                        style={{
                            background: "white",
                            padding: "20px",
                            borderRadius: "20px",
                            boxShadow: "0 10px 25px rgba(0,0,0,.08)"
                        }}
                    >

                        <h2>Original Image</h2>

                        <br />

                        <img
                            src={prediction.preview_url}
                            alt="Original"
                            style={{
                                width: "100%",
                                borderRadius: "15px"
                            }}
                        />

                    </div>

                    <div
                        style={{
                            background: "white",
                            padding: "20px",
                            borderRadius: "20px",
                            boxShadow: "0 10px 25px rgba(0,0,0,.08)"
                        }}
                    >

                        <h2>Predicted Mask</h2>

                        <br />

                        <img
                            src={prediction.mask_url}
                            alt="Prediction"
                            style={{
                                width: "100%",
                                borderRadius: "15px"
                            }}
                        />

                    </div>

                </div>
            }

        </>

    );

}