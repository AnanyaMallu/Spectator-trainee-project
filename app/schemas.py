from pydantic import BaseModel, ConfigDict

class SpectatorSourceBase(BaseModel):
    name: str
    email: str

class SpectatorSourceCreate(SpectatorSourceBase):
    pass

class SpectatorSource(SpectatorSourceBase):
    id: int
    model_config = ConfigDict(from_attributes=True)

class SpotCreate(BaseModel):
    spotter_id: int
    spotted_id: int

class SpotResult(BaseModel):
    spotter: SpectatorSource
    spotted: SpectatorSource