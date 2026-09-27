export default function ImagePreview({ image }) {

    if (!image) {

        return (

            <div
                style={{
                    background: "white",
                    padding: "40px",
                    borderRadius: "18px",
                    textAlign: "center",
                    boxShadow: "0 10px 25px rgba(0,0,0,.08)"
                }}
            >
                <h2>No Image Selected</h2>
                <p>Please upload an image to preview it.</p>
            </div>

        );

    }

    return (

        <div
            style={{
                background: "white",
                padding: "25px",
                borderRadius: "18px",
                boxShadow: "0 10px 25px rgba(0,0,0,.08)"
            }}
        >

            <h2>Image Preview</h2>

            <br />

            <img
                src={URL.createObjectURL(image)}
                alt="Preview"
                style={{
                    width: "100%",
                    maxHeight: "500px",
                    objectFit: "contain",
                    borderRadius: "15px"
                }}
            />

        </div>

    );

}