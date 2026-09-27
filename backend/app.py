# Flask / FastAPI app entry point
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routes.predict import router


app = FastAPI(
    title="MiM-UNet Building Segmentation API",
    version="1.0.0"
)
from fastapi.staticfiles import StaticFiles
import os

app.mount(
    "/outputs",
    StaticFiles(directory=os.path.join(os.path.dirname(__file__), "outputs")),
    name="outputs",
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(router)


@app.get("/")
def home():

    return {
        "message": "MiM-UNet Building Segmentation API is Running 🚀"
    }


if __name__ == "__main__":

    import uvicorn

    uvicorn.run(
        "app:app",
        host="0.0.0.0",
        port=8000,
        reload=True
    )