import os
from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession
from sqlalchemy.orm import sessionmaker
from neo4j import GraphDatabase

# --- PostgreSQL Connection Pooling ---
# Retrieve DATABASE_URL from environment; convert postgresql:// to postgresql+asyncpg:// if needed.
POSTGRES_URL = os.getenv("DATABASE_URL", "postgresql+asyncpg://palms:palms_pass@localhost:5432/palms_db")
if POSTGRES_URL.startswith("postgresql://"):
    POSTGRES_URL = POSTGRES_URL.replace("postgresql://", "postgresql+asyncpg://", 1)

# Async PostgreSQL Engine
pg_engine = create_async_engine(
    POSTGRES_URL,
    echo=False,
    pool_size=20,
    max_overflow=10
)

async_session_maker = sessionmaker(
    pg_engine, class_=AsyncSession, expire_on_commit=False
)

async def get_pg_session() -> AsyncSession:
    async with async_session_maker() as session:
        yield session


# --- Neo4j Connection Pooling ---
NEO4J_URI = os.getenv("NEO4J_URI", "bolt://localhost:7687")
NEO4J_USER = os.getenv("NEO4J_USER", "neo4j")
NEO4J_PASSWORD = os.getenv("NEO4J_PASSWORD", "neo4j_password")

class Neo4jConnection:
    def __init__(self, uri, user, pwd):
        self.__driver = GraphDatabase.driver(uri, auth=(user, pwd), max_connection_pool_size=50)

    def close(self):
        self.__driver.close()

    def get_driver(self):
        return self.__driver

neo4j_conn = Neo4jConnection(NEO4J_URI, NEO4J_USER, NEO4J_PASSWORD)

def get_neo4j_driver():
    return neo4j_conn.get_driver()
