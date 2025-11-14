export type Estado = 'Activo' | 'Inactivo';

export interface CargaHoraria {
  id: string;
  materia: string;
  dia: 'Lunes' | 'Martes' | 'Miércoles' | 'Jueves' | 'Viernes' | 'Sábado';
  curso: string; // ej: "5to", "1ro", etc.
  paralelo: string; // ej: "A", "B", "C"
  horaInicio: string; // formato HH:mm
  horaFin: string; // formato HH:mm
  horasSemana?: number; // calculado
}

export interface Profesor {
  id: string;
  nombreCompleto: string;
  correo: string;
  telefono?: string;
  anosExperiencia: number;
  estado: Estado;
  cargaHoraria: CargaHoraria[];
  materiaPrincipal?: string;
}

export interface Administrativo {
  id: string;
  nombreCompleto: string;
  correo: string;
  telefono?: string;
  anosExperiencia: number;
  estado: Estado;
  cargoPrincipal: string;
  departamentos: string[];
  horasSemana: number;
}
