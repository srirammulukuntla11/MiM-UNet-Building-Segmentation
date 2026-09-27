 // InfoCard component
import { FaDatabase, FaMicrochip } from "react-icons/fa";

export default function InfoCard() {
  return (
    <div className="info-grid">

      <div className="info-card">

        <h2>
          <FaDatabase /> Dataset Information
        </h2>

        <table>

          <tbody>

            <tr>
              <td>Dataset</td>
              <td>WHU Building Dataset</td>
            </tr>

            <tr>
              <td>Classes</td>
              <td>2</td>
            </tr>

            <tr>
              <td>Image Size</td>
              <td>512 × 512</td>
            </tr>

            <tr>
              <td>Format</td>
              <td>PNG</td>
            </tr>

          </tbody>

        </table>

      </div>

      <div className="info-card">

        <h2>
          <FaMicrochip /> Model Information
        </h2>

        <table>

          <tbody>

            <tr>
              <td>Architecture</td>
              <td>MiM-UNet</td>
            </tr>

            <tr>
              <td>Framework</td>
              <td>PyTorch</td>
            </tr>

            <tr>
              <td>Task</td>
              <td>Semantic Segmentation</td>
            </tr>

            <tr>
              <td>Backend</td>
              <td>FastAPI</td>
            </tr>

          </tbody>

        </table>

      </div>

    </div>
  );
}