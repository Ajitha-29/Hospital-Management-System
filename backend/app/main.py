from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def home():
    return {
        "message": "Welcome to our Full Stack Project"
    }

@app.get("/students")
def get_students():
    return {
        "students": ["Arun", "Priya", "Kumar"]
    }