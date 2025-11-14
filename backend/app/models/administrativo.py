from pydantic import BaseModel, EmailStr
from typing import List, Optional


class AdministrativoBase(BaseModel):
    nombreCompleto: str
    correo: EmailStr
    telefono: Optional[str] = None
    anosExperiencia: int = 0
    estado: str = "Activo"  # "Activo" | "Inactivo"
    cargoPrincipal: str
    departamentos: List[str] = []
    horasSemana: int = 40


class AdministrativoCreate(AdministrativoBase):
    pass


class AdministrativoUpdate(BaseModel):
    nombreCompleto: Optional[str] = None
    correo: Optional[EmailStr] = None
    telefono: Optional[str] = None
    anosExperiencia: Optional[int] = None
    estado: Optional[str] = None
    cargoPrincipal: Optional[str] = None
    departamentos: Optional[List[str]] = None
    horasSemana: Optional[int] = None


class Administrativo(AdministrativoBase):
    id: str

    class Config:
        from_attributes = True
