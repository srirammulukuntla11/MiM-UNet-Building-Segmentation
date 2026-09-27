export default function About() {
  return (
    <div className="about-page">

      <h1 className="about-title">
        🛰 About Application
      </h1>

      <div className="about-card">

        <h2>Overview</h2>

        <p>
          MiM-UNet Building Segmentation is an AI-powered web application
          that automatically detects and segments buildings from satellite
          imagery. The application provides a simple and interactive
          interface for uploading images, generating predictions,
          and visualizing AI-powered segmentation results.
        </p>

      </div>

      <div className="about-card">

        <h2>✨ Key Features</h2>

        <ul>

          <li>AI-based Building Segmentation</li>

          <li>Upload Satellite Images</li>

          <li>Original & Predicted Image Preview</li>

          <li>Interactive Analytics Dashboard</li>

          <li>Prediction History Management</li>

          <li>Download Prediction Results</li>

        </ul>

      </div>

      <div className="about-card">

        <h2>🚀 How to Use</h2>

        <ol>

          <li>Navigate to the Predict page.</li>

          <li>Upload a satellite image.</li>

          <li>Click the Predict button.</li>

          <li>Wait for the AI model to process the image.</li>

          <li>View the prediction result.</li>

          <li>Download or access it later from the History page.</li>

        </ol>

      </div>

    </div>
  );
}