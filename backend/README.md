# BRISA Backend

Backend API del Sistema Escolar BRISA, construido con FastAPI y MySQL.

> **Versión recomendada de Python:** 3.12.0. Usa `pyenv local 3.12.0` (o instala la versión manualmente) antes de crear tu entorno virtual.

## Estructura del Proyecto

```
backend/
├── app/
│   ├── __init__.py
│   ├── main.py              # FastAPI app principal
│   ├── api/
│   │   ├── __init__.py
│   │   └── v1/
│   │       ├── __init__.py
│   │       ├── profesores.py      # Router de profesores
│   │       └── administrativos.py # Router de administrativos
│   ├── models/
│   │   ├── __init__.py
│   │   ├── profesor.py            # Modelos Pydantic de Profesor
│   │   ├── administrativo.py      # Modelos Pydantic de Administrativo
│   │   └── carga_horaria.py       # Modelo Pydantic de CargaHoraria
│   └── db/
│       ├── __init__.py
│       ├── connection.py          # Configuración SQLAlchemy
│       └── schema.sql             # Esquema de base de datos
├── requirements.txt
├── .env.example
└── README.md
```

## Instalación

1. Crear un entorno virtual con **Python 3.12.0**:
```bash
pyenv local 3.12.0      # opcional
python -m venv venv
source venv/bin/activate  # En Windows: venv\Scripts\activate
```

2. Instalar dependencias:
```bash
pip install -r requirements.txt
```

3. Configurar variables de entorno:
```bash
cp .env.example .env
# Editar .env con tus credenciales de MySQL
```

4. Crear la base de datos:
```bash
mysql -u root -p < app/db/schema.sql
```

## Ejecución

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

La API estará disponible en: http://localhost:8000

## Documentación

Una vez ejecutando, puedes acceder a:
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## Endpoints Disponibles

### Profesores
- `GET /api/v1/profesores` - Listar todos los profesores
- `GET /api/v1/profesores/{id}` - Obtener un profesor
- `POST /api/v1/profesores` - Crear un profesor
- `PUT /api/v1/profesores/{id}` - Actualizar un profesor
- `DELETE /api/v1/profesores/{id}` - Eliminar un profesor

### Administrativos
- `GET /api/v1/administrativos` - Listar todos los administrativos
- `GET /api/v1/administrativos/{id}` - Obtener un administrativo
- `POST /api/v1/administrativos` - Crear un administrativo
- `PUT /api/v1/administrativos/{id}` - Actualizar un administrativo
- `DELETE /api/v1/administrativos/{id}` - Eliminar un administrativo

## Próximos Pasos

- [ ] Implementar conexión real con MySQL usando SQLAlchemy ORM
- [ ] Agregar autenticación y autorización (JWT)
- [ ] Implementar validaciones de negocio
- [ ] Agregar logging y manejo de errores
- [ ] Implementar tests unitarios y de integración
