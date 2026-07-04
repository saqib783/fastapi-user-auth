from fastapi import FastAPI
import pymysql

app = FastAPI()
@app.get("/")
def home():
    with open("index.html/template","r",enconding="UTF-8") as f:
        return f.read()
    