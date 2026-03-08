from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, EmailStr, Field
from typing import List, Optional
from datetime import datetime
import os

MONGODB_URL = os.getenv("MONGODB_URL", "mongodb://admin:password123@localhost:27017")
DATABASE_NAME = os.getenv("DATABASE_NAME", "bobtis")
CORS_ORIGINS = os.getenv("CORS_ORIGINS", "http://localhost:3000").split(",")

app = FastAPI(title="bobtis API", description="Backend API for bobtis software development company", version="1.0.0")

app.add_middleware(CORSMiddleware, allow_origins=CORS_ORIGINS, allow_credentials=True, allow_methods=["*"], allow_headers=["*"])

client: AsyncIOMotorClient = None
db = None

async def connect_to_mongo():
    global client, db
    try:
        client = AsyncIOMotorClient(MONGODB_URL)
        db = client[DATABASE_NAME]
        await client.admin.command('ping')
        print(f"Connected to MongoDB: {DATABASE_NAME}")
    except Exception as e:
        print(f"Error connecting to MongoDB: {e}")
        raise e

async def close_mongo_connection():
    global client
    if client:
        client.close()

# Contact Models
class ContactBase(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    email: EmailStr
    phone: Optional[str] = None
    company: Optional[str] = None
    service_type: str
    message: str = Field(..., min_length=10, max_length=2000)

class ContactCreate(ContactBase):
    pass

class ContactUpdate(BaseModel):
    status: Optional[str] = None

class ContactResponse(ContactBase):
    id: str
    created_at: datetime
    status: str = "new"

# Transaction Models
class TransactionBase(BaseModel):
    client_name: str
    project_name: str
    project_description: str
    service_type: str
    amount: float
    status: str = "pending"

class TransactionCreate(TransactionBase):
    pass

class TransactionUpdate(BaseModel):
    client_name: Optional[str] = None
    project_name: Optional[str] = None
    project_description: Optional[str] = None
    service_type: Optional[str] = None
    amount: Optional[float] = None
    status: Optional[str] = None

class TransactionResponse(TransactionBase):
    id: str
    created_at: datetime

# Analytics Model
class Analytics(BaseModel):
    total_visits: int = 0
    unique_visitors: int = 0
    total_leads: int = 0
    total_revenue: float = 0.0

@app.on_event("startup")
async def startup_event():
    await connect_to_mongo()

@app.on_event("shutdown")
async def shutdown_event():
    await close_mongo_connection()

@app.get("/")
async def root():
    return {"message": "Welcome to bobtis API", "version": "1.0.0", "status": "running"}

@app.get("/health")
async def health_check():
    return {"status": "healthy", "database": "connected" if db else "disconnected", "timestamp": datetime.utcnow().isoformat()}

# Contacts API
@app.post("/api/contacts", response_model=ContactResponse, status_code=201)
async def create_contact(contact: ContactCreate):
    if not db:
        raise HTTPException(status_code=503, detail="Database not connected")
    try:
        contact_dict = contact.dict()
        contact_dict["created_at"] = datetime.utcnow()
        contact_dict["status"] = "new"
        result = await db.contacts.insert_one(contact_dict)
        contact_dict["id"] = str(result.inserted_id)
        return contact_dict
    except Exception as e:
        print(f"Error creating contact: {e}")
        raise HTTPException(status_code=500, detail="Failed to create contact")

@app.get("/api/contacts", response_model=List[ContactResponse])
async def get_contacts(skip: int = 0, limit: int = 100):
    if not db:
        raise HTTPException(status_code=503, detail="Database not connected")
    try:
        contacts = await db.contacts.find().skip(skip).limit(limit).sort("created_at", -1).to_list(length=limit)
        return [{**contact, "id": str(contact["_id"]), "_id": None} for contact in contacts]
    except Exception as e:
        print(f"Error fetching contacts: {e}")
        raise HTTPException(status_code=500, detail="Failed to fetch contacts")

@app.get("/api/contacts/{contact_id}", response_model=ContactResponse)
async def get_contact(contact_id: str):
    if not db:
        raise HTTPException(status_code=503, detail="Database not connected")
    try:
        from bson import ObjectId
        contact = await db.contacts.find_one({"_id": ObjectId(contact_id)})
        if not contact:
            raise HTTPException(status_code=404, detail="Contact not found")
        contact["id"] = str(contact["_id"])
        contact.pop("_id")
        return contact
    except Exception as e:
        print(f"Error fetching contact: {e}")
        raise HTTPException(status_code=500, detail="Failed to fetch contact")

@app.patch("/api/contacts/{contact_id}", response_model=ContactResponse)
async def update_contact(contact_id: str, contact_update: ContactUpdate):
    if not db:
        raise HTTPException(status_code=503, detail="Database not connected")
    try:
        from bson import ObjectId
        update_data = {k: v for k, v in contact_update.dict().items() if v is not None}
        if not update_data:
            raise HTTPException(status_code=400, detail="No valid fields to update")
        result = await db.contacts.update_one({"_id": ObjectId(contact_id)}, {"$set": update_data})
        if result.matched_count == 0:
            raise HTTPException(status_code=404, detail="Contact not found")
        contact = await db.contacts.find_one({"_id": ObjectId(contact_id)})
        contact["id"] = str(contact["_id"])
        contact.pop("_id")
        return contact
    except HTTPException:
        raise
    except Exception as e:
        print(f"Error updating contact: {e}")
        raise HTTPException(status_code=500, detail="Failed to update contact")

@app.delete("/api/contacts/{contact_id}")
async def delete_contact(contact_id: str):
    if not db:
        raise HTTPException(status_code=503, detail="Database not connected")
    try:
        from bson import ObjectId
        result = await db.contacts.delete_one({"_id": ObjectId(contact_id)})
        if result.deleted_count == 0:
            raise HTTPException(status_code=404, detail="Contact not found")
        return {"message": "Contact deleted successfully"}
    except Exception as e:
        print(f"Error deleting contact: {e}")
        raise HTTPException(status_code=500, detail="Failed to delete contact")

# Transactions API
@app.post("/api/transactions", response_model=TransactionResponse, status_code=201)
async def create_transaction(transaction: TransactionCreate):
    if not db:
        raise HTTPException(status_code=503, detail="Database not connected")
    try:
        transaction_dict = transaction.dict()
        transaction_dict["created_at"] = datetime.utcnow()
        result = await db.transactions.insert_one(transaction_dict)
        transaction_dict["id"] = str(result.inserted_id)
        return transaction_dict
    except Exception as e:
        print(f"Error creating transaction: {e}")
        raise HTTPException(status_code=500, detail="Failed to create transaction")

@app.get("/api/transactions", response_model=List[TransactionResponse])
async def get_transactions(skip: int = 0, limit: int = 100):
    if not db:
        raise HTTPException(status_code=503, detail="Database not connected")
    try:
        transactions = await db.transactions.find().skip(skip).limit(limit).sort("created_at", -1).to_list(length=limit)
        return [{**t, "id": str(t["_id"]), "_id": None} for t in transactions]
    except Exception as e:
        print(f"Error fetching transactions: {e}")
        raise HTTPException(status_code=500, detail="Failed to fetch transactions")

@app.get("/api/transactions/{transaction_id}", response_model=TransactionResponse)
async def get_transaction(transaction_id: str):
    if not db:
        raise HTTPException(status_code=503, detail="Database not connected")
    try:
        from bson import ObjectId
        transaction = await db.transactions.find_one({"_id": ObjectId(transaction_id)})
        if not transaction:
            raise HTTPException(status_code=404, detail="Transaction not found")
        transaction["id"] = str(transaction["_id"])
        transaction.pop("_id")
        return transaction
    except Exception as e:
        print(f"Error fetching transaction: {e}")
        raise HTTPException(status_code=500, detail="Failed to fetch transaction")

@app.patch("/api/transactions/{transaction_id}", response_model=TransactionResponse)
async def update_transaction(transaction_id: str, transaction_update: TransactionUpdate):
    if not db:
        raise HTTPException(status_code=503, detail="Database not connected")
    try:
        from bson import ObjectId
        update_data = {k: v for k, v in transaction_update.dict().items() if v is not None}
        if not update_data:
            raise HTTPException(status_code=400, detail="No valid fields to update")
        result = await db.transactions.update_one({"_id": ObjectId(transaction_id)}, {"$set": update_data})
        if result.matched_count == 0:
            raise HTTPException(status_code=404, detail="Transaction not found")
        transaction = await db.transactions.find_one({"_id": ObjectId(transaction_id)})
        transaction["id"] = str(transaction["_id"])
        transaction.pop("_id")
        return transaction
    except HTTPException:
        raise
    except Exception as e:
        print(f"Error updating transaction: {e}")
        raise HTTPException(status_code=500, detail="Failed to update transaction")

@app.delete("/api/transactions/{transaction_id}")
async def delete_transaction(transaction_id: str):
    if not db:
        raise HTTPException(status_code=503, detail="Database not connected")
    try:
        from bson import ObjectId
        result = await db.transactions.delete_one({"_id": ObjectId(transaction_id)})
        if result.deleted_count == 0:
            raise HTTPException(status_code=404, detail="Transaction not found")
        return {"message": "Transaction deleted successfully"}
    except Exception as e:
        print(f"Error deleting transaction: {e}")
        raise HTTPException(status_code=500, detail="Failed to delete transaction")

# Analytics API
@app.get("/api/analytics")
async def get_analytics():
    if not db:
        raise HTTPException(status_code=503, detail="Database not connected")
    try:
        total_leads = await db.contacts.count_documents({})
        paid_transactions = await db.transactions.find({"status": "paid"}).to_list(length=1000)
        total_revenue = sum(t.get("amount", 0) for t in paid_transactions)
        
        # Get contacts by status
        new_contacts = await db.contacts.count_documents({"status": "new"})
        contacted_contacts = await db.contacts.count_documents({"status": "contacted"})
        accepted_contacts = await db.contacts.count_documents({"status": "accepted"})
        rejected_contacts = await db.contacts.count_documents({"status": "rejected"})
        
        return {
            "total_leads": total_leads,
            "new_leads": new_contacts,
            "contacted_leads": contacted_contacts,
            "accepted_leads": accepted_contacts,
            "rejected_leads": rejected_contacts,
            "total_revenue": total_revenue,
            "pending_payments": sum(t.get("amount", 0) for t in await db.transactions.find({"status": "pending"}).to_list(length=1000)),
            "overdue_payments": sum(t.get("amount", 0) for t in await db.transactions.find({"status": "overdue"}).to_list(length=1000)),
        }
    except Exception as e:
        print(f"Error fetching analytics: {e}")
        raise HTTPException(status_code=500, detail="Failed to fetch analytics")

# Services API
@app.get("/api/services")
async def get_services():
    return [
        {"id": "web-development", "name": "Web Development", "description": "Custom websites and web applications built with modern technologies", "icon": "code"},
        {"id": "mobile-apps", "name": "Mobile Applications", "description": "Native and cross-platform mobile apps for iOS and Android", "icon": "smartphone"},
        {"id": "ecommerce", "name": "E-commerce Solutions", "description": "Online stores with secure payment processing and inventory management", "icon": "shopping-cart"},
        {"id": "restaurant-software", "name": "Restaurant Software", "description": "POS systems, table management, and kitchen display systems", "icon": "utensils"},
        {"id": "retail-software", "name": "Retail Software", "description": "Point of sale, inventory management, and customer loyalty systems", "icon": "store"},
        {"id": "telecom-software", "name": "Telecom Solutions", "description": "Billing systems, customer management, and network monitoring", "icon": "antenna"},
        {"id": "cloud-solutions", "name": "Cloud Solutions", "description": "Cloud deployment, migration, and infrastructure management", "icon": "cloud"},
        {"id": "ui-ux-design", "name": "UI/UX Design", "description": "User-centered design for web and mobile applications", "icon": "palette"},
    ]
