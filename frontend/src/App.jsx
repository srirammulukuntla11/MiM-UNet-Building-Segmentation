import { useState } from "react";
import axios from "axios";

function App() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setImage(file);
    setPreview(URL.createObjectURL(file));
    setResult(null);
  };

  const predictImage = async () => {
    if (!image) {
      alert("Please select an image.");
      return;
    }

    const formData = new FormData();
    formData.append("file", image);

    try {
      setLoading(true);

      const response = await axios.post(
        "http://127.0.0.1:8000/predict",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setResult(response.data.mask_path);

      setLoading(false);
    } catch (err) {
      console.log(err);
      alert("Prediction Failed");
      setLoading(false);
    }
  };

  return (
    <div className="container">

      <h1>MiM-UNet Building Segmentation</h1>

      <input
        type="file"
        accept="image/*"
        onChange={handleImage}
      />

      <br />
      <br />

      {preview && (
        <img
          src={preview}
          alt="Preview"
          className="preview"
        />
      )}

      <br />

      <button
        onClick={predictImage}
      >
        Predict
      </button>

      <br />
      <br />

      {loading && <h2>Predicting...</h2>}

      {result && (
        <>
          <h2>Prediction Completed</h2>

          <p>
            Mask saved at:
          </p>

          <code>{result}</code>
        </>
      )}

    </div>
  );
}

export default App;