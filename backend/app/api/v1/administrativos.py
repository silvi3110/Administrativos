from fastapi import APIRouter, HTTPException
from typing import List
from app.models.administrativo import Administrativo, AdministrativoCreate, AdministrativoUpdate

router = APIRouter()

# Datos mock temporales (se reemplazará con consultas a MySQL)
_administrativos_data = []


@router.get("/", response_model=List[Administrativo])
async def get_administrativos():
    """
    Obtener lista de todos los administrativos
    """
    # TODO: Implementar consulta a MySQL
    return _administrativos_data


@router.get("/{admin_id}", response_model=Administrativo)
async def get_administrativo(admin_id: str):
    """
    Obtener un administrativo por ID
    """
    # TODO: Implementar consulta a MySQL
    admin = next((a for a in _administrativos_data if a.id == admin_id), None)
    if not admin:
        raise HTTPException(status_code=404, detail="Administrativo no encontrado")
    return admin


@router.post("/", response_model=Administrativo, status_code=201)
async def create_administrativo(admin: AdministrativoCreate):
    """
    Crear un nuevo administrativo
    """
    # TODO: Implementar inserción en MySQL
    nuevo_admin = Administrativo(
        id=str(len(_administrativos_data) + 1),
        **admin.model_dump()
    )
    _administrativos_data.append(nuevo_admin)
    return nuevo_admin


@router.put("/{admin_id}", response_model=Administrativo)
async def update_administrativo(admin_id: str, admin_update: AdministrativoUpdate):
    """
    Actualizar un administrativo existente
    """
    # TODO: Implementar actualización en MySQL
    index = next((i for i, a in enumerate(_administrativos_data) if a.id == admin_id), None)
    if index is None:
        raise HTTPException(status_code=404, detail="Administrativo no encontrado")
    
    update_data = admin_update.model_dump(exclude_unset=True)
    _administrativos_data[index] = _administrativos_data[index].model_copy(update=update_data)
    return _administrativos_data[index]


@router.delete("/{admin_id}", status_code=204)
async def delete_administrativo(admin_id: str):
    """
    Eliminar un administrativo
    """
    # TODO: Implementar eliminación en MySQL
    index = next((i for i, a in enumerate(_administrativos_data) if a.id == admin_id), None)
    if index is None:
        raise HTTPException(status_code=404, detail="Administrativo no encontrado")
    
    _administrativos_data.pop(index)
    return None
