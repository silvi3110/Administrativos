from pydantic import BaseModel
from typing import Optional


class CargaHoraria(BaseModel):
    id: str
    materia: str
    dia: str  # "Lunes" | "Martes" | "Miércoles" | "Jueves" | "Viernes" | "Sábado"
    curso: str  # ej: "5to", "1ro", etc.
    paralelo: str  # ej: "A", "B", "C"
    horaInicio: str  # formato HH:mm
    horaFin: str  # formato HH:mm
    horasSemana: Optional[float] = None  # calculado

    class Config:
        from_attributes = True
