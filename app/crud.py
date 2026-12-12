from sqlalchemy.orm import Session
from . import models, schemas

def get_all_sources(db: Session):
    return db.query(models.SpectatorSource).all()

def get_source_by_id(db: Session, source_id: int):
    return db.query(models.SpectatorSource).filter(models.SpectatorSource.id == source_id).first()

def create_source(db: Session, source: schemas.SpectatorSourceCreate):
    db_source = models.SpectatorSource(name=source.name, email=source.email)
    db.add(db_source)
    db.commit()
    db.refresh(db_source)
    return db_source

def delete_source(db: Session, source_id: int):
    db_source = get_source_by_id(db, source_id)
    if db_source:
        db.delete(db_source)
        db.commit()
        return True
    return False

def log_spot(db: Session, spotter_id: int, spotted_id: int):
    spotter = get_source_by_id(db, spotter_id)
    spotted = get_source_by_id(db, spotted_id)
    if not spotter or not spotted:
        return None
    spotter.spots += 1
    spotted.times_spotted += 1
    db.commit()
    db.refresh(spotter)
    db.refresh(spotted)
    return {"spotter": spotter, "spotted": spotted}