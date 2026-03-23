from fastapi import FastAPI
from pydantic import BaseModel
from typing import List
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# CORS ခွင့်ပြုချက် (Frontend က လှမ်းခေါ်လို့ရအောင်)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Product Structure သတ်မှတ်ချက်
class Product(BaseModel):
    name: str
    price: float
    image: str
    rating: int

# လက်ရှိ ရှိနေတဲ့ Product စာရင်း (Database မသုံးသေးရင် memory ထဲမှာ သိမ်းထားမယ်)
products = [
    {"id": 1, "name": "Premium Hoodie", "price": 45.0, "image": "https://...", "rating": 5},
]

# ၁။ Product တွေ အကုန်ပြန်ပြမယ် (Shop Page အတွက်)
@app.get("/products")
def get_products():
    return products

# ၂။ Product အသစ် လက်ခံမယ် (Admin Panel အတွက်)
@app.post("/products")
def add_product(product: Product):
    new_id = len(products) + 1
    product_data = product.dict()
    product_data["id"] = new_id
    products.append(product_data) # စာရင်းထဲ အသစ်ထည့်လိုက်ပြီ!
    return {"message": "Product added!", "data": product_data}