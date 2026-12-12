from sqlalchemy import Column, Integer, String
from .database import Base

class SpectatorSource(Base):
    __tablename__ = "specsources"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    email = Column(String(100), unique=True, nullable=False)
    spots = Column(Integer, nullable=False, default=0)          
    times_spotted = Column(Integer, nullable=False, default=0)  
    