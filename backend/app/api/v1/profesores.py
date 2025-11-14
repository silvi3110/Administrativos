from fastapi import APIRouter, HTTPException
from typing import List
from app.models.profesor import Profesor, ProfesorCreate, ProfesorUpdate

router = APIRouter()

# Datos mock temporales (se reemplazará con consultas a MySQL)
_profesores_data = []


@router.get("/", response_model=List[Profesor])
async def get_profesores():
    """
    Obtener lista de todos los profesores
    """
    # TODO: Implementar consulta a MySQL
    return _profesores_data


@router.get("/{profesor_id}", response_model=Profesor)
async def get_profesor(profesor_id: str):
    """
    Obtener un profesor por ID
    """
    # TODO: Implementar consulta a MySQL
    profesor = next((p for p in _profesores_data if p.id == profesor_id), None)
    if not profesor:
        raise HTTPException(status_code=404, detail="Profesor no encontrado")
    return profesor


@router.post("/", response_model=Profesor, status_code=201)
async def create_profesor(profesor: ProfesorCreate):
    """
    Crear un nuevo profesor
    """
    # TODO: Implementar inserción en MySQL
    nuevo_profesor = Profesor(
        id=str(len(_profesores_data) + 1),
        **profesor.model_dump()
    )
    _profesores_data.append(nuevo_profesor)
    return nuevo_profesor


@router.put("/{profesor_id}", response_model=Profesor)
async def update_profesor(profesor_id: str, profesor_update: ProfesorUpdate):
    """
    Actualizar un profesor existente
    """
    # TODO: Implementar actualización en MySQL
    index = next((i for i, p in enumerate(_profesores_data) if p.id == profesor_id), None)
    if index is None:
        raise HTTPException(status_code=404, detail="Profesor no encontrado")
    
    update_data = profesor_update.model_dump(exclude_unset=True)
    _profesores_data[index] = _profesores_data[index].model_copy(update=update_data)
    return _profesores_data[index]


@router.delete("/{profesor_id}", status_code=204)
async def delete_profesor(profesor_id: str):
    """
    Eliminar un profesor
    """
    # TODO: Implementar eliminación en MySQL
    index = next((i for i, p in enumerate(_profesores_data) if p.id == profesor_id), None)
    if index is None:
        raise HTTPException(status_code=404, detail="Profesor no encontrado")
    
    _profesores_data.pop(index)
    return None


@router.post("/{profesor_id}/carga-horaria", response_model=Profesor)
async def add_carga_horaria(profesor_id: str, carga_horaria: dict):
    """
    Agregar carga horaria a un profesor
    """
    # TODO: Implementar inserción de carga horaria en MySQL
    raise HTTPException(status_code=501, detail="No implementado aún")


@router.delete("/{profesor_id}/carga-horaria/{carga_id}", response_model=Profesor)
async def delete_carga_horaria(profesor_id: str, carga_id: str):
    """
    Eliminar una carga horaria de un profesor
    """
    # TODO: Implementar eliminación de carga horaria en MySQL
    raise HTTPException(status_code=501, detail="No implementado aún")
