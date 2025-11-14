from pydantic import BaseModel, EmailStr
from typing import List, Optional
from app.models.carga_horaria import CargaHoraria


class ProfesorBase(BaseModel):
    nombreCompleto: str
    correo: EmailStr
    telefono: Optional[str] = None
    anosExperiencia: int = 0
    estado: str = "Activo"  # "Activo" | "Inactivo"
    materiaPrincipal: Optional[str] = None
    cargaHoraria: List[CargaHoraria] = []


class ProfesorCreate(ProfesorBase):
    pass


class ProfesorUpdate(BaseModel):
    nombreCompleto: Optional[str] = None
    correo: Optional[EmailStr] = None
    telefono: Optional[str] = None
    anosExperiencia: Optional[int] = None
    estado: Optional[str] = None
    materiaPrincipal: Optional[str] = None
    cargaHoraria: Optional[List[CargaHoraria]] = None


class Profesor(ProfesorBase):
    id: str

    class Config:
        from_attributes = True
