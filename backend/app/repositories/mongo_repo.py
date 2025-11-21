from motor.motor_asyncio import AsyncIOMotorDatabase
from typing import Dict, Any, List, Optional
from bson import ObjectId

class MongoRepository:
    def __init__(self, db: AsyncIOMotorDatabase, collection_name: str):
        self.collection = db[collection_name]

    async def create(self, data: Dict[str, Any]) -> str:
        result = await self.collection.insert_one(data)
        return str(result.inserted_id)

    async def get(self, id: str) -> Optional[Dict[str, Any]]:
        try:
            oid = ObjectId(id)
        except:
            return None
        return await self.collection.find_one({"_id": oid})

    async def update(self, id: str, data: Dict[str, Any]) -> bool:
        try:
            oid = ObjectId(id)
        except:
            return False
        result = await self.collection.update_one({"_id": oid}, {"$set": data})
        return result.modified_count > 0

    async def delete(self, id: str) -> bool:
        try:
            oid = ObjectId(id)
        except:
            return False
        result = await self.collection.delete_one({"_id": oid})
        return result.deleted_count > 0
    
    async def find_one(self, query: Dict[str, Any]) -> Optional[Dict[str, Any]]:
        return await self.collection.find_one(query)
