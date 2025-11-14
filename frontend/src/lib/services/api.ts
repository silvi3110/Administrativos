import type { Profesor, Administrativo, CargaHoraria } from '$lib/types';

// Simular latencia
const delay = (ms: number = 300) => new Promise(resolve => setTimeout(resolve, ms));

// Datos mock de profesores
let profesoresData: Profesor[] = [
  {
    id: '1',
    nombreCompleto: 'Ana María López',
    correo: 'ana.lopez@ecis.edu',
    telefono: '+593 99 123 4567',
    anosExperiencia: 8,
    estado: 'Activo',
    materiaPrincipal: 'Matemáticas',
    cargaHoraria: [
      {
        id: 'ch1',
        materia: 'Matemáticas',
        dia: 'Lunes',
        curso: '5to',
        paralelo: 'A',
        horaInicio: '08:00',
        horaFin: '09:30',
        horasSemana: 1.5
      },
      {
        id: 'ch2',
        materia: 'Matemáticas',
        dia: 'Miércoles',
        curso: '5to',
        paralelo: 'A',
        horaInicio: '08:00',
        horaFin: '09:30',
        horasSemana: 1.5
      },
      {
        id: 'ch3',
        materia: 'Matemáticas',
        dia: 'Viernes',
        curso: '5to',
        paralelo: 'B',
        horaInicio: '10:00',
        horaFin: '11:30',
        horasSemana: 1.5
      }
    ]
  },
  {
    id: '2',
    nombreCompleto: 'Carlos Mendoza',
    correo: 'carlos.mendoza@ecis.edu',
    telefono: '+593 99 234 5678',
    anosExperiencia: 12,
    estado: 'Activo',
    materiaPrincipal: 'Ciencias Naturales',
    cargaHoraria: [
      {
        id: 'ch4',
        materia: 'Ciencias Naturales',
        dia: 'Martes',
        curso: '4to',
        paralelo: 'A',
        horaInicio: '09:00',
        horaFin: '10:30',
        horasSemana: 1.5
      },
      {
        id: 'ch5',
        materia: 'Ciencias Naturales',
        dia: 'Jueves',
        curso: '4to',
        paralelo: 'A',
        horaInicio: '09:00',
        horaFin: '10:30',
        horasSemana: 1.5
      }
    ]
  },
  {
    id: '3',
    nombreCompleto: 'Elena Rodríguez',
    correo: 'elena.rodriguez@ecis.edu',
    telefono: '+593 99 345 6789',
    anosExperiencia: 5,
    estado: 'Activo',
    materiaPrincipal: 'Lengua y Literatura',
    cargaHoraria: [
      {
        id: 'ch6',
        materia: 'Lengua y Literatura',
        dia: 'Lunes',
        curso: '6to',
        paralelo: 'A',
        horaInicio: '10:00',
        horaFin: '11:30',
        horasSemana: 1.5
      },
      {
        id: 'ch7',
        materia: 'Lengua y Literatura',
        dia: 'Miércoles',
        curso: '6to',
        paralelo: 'A',
        horaInicio: '10:00',
        horaFin: '11:30',
        horasSemana: 1.5
      },
      {
        id: 'ch8',
        materia: 'Lengua y Literatura',
        dia: 'Viernes',
        curso: '6to',
        paralelo: 'B',
        horaInicio: '08:00',
        horaFin: '09:30',
        horasSemana: 1.5
      }
    ]
  },
  {
    id: '4',
    nombreCompleto: 'Roberto Silva',
    correo: 'roberto.silva@ecis.edu',
    telefono: '+593 99 456 7890',
    anosExperiencia: 15,
    estado: 'Activo',
    materiaPrincipal: 'Historia',
    cargaHoraria: [
      {
        id: 'ch9',
        materia: 'Historia',
        dia: 'Martes',
        curso: '3ro',
        paralelo: 'A',
        horaInicio: '11:00',
        horaFin: '12:30',
        horasSemana: 1.5
      },
      {
        id: 'ch10',
        materia: 'Historia',
        dia: 'Jueves',
        curso: '3ro',
        paralelo: 'A',
        horaInicio: '11:00',
        horaFin: '12:30',
        horasSemana: 1.5
      }
    ]
  },
  {
    id: '5',
    nombreCompleto: 'María González',
    correo: 'maria.gonzalez@ecis.edu',
    telefono: '+593 99 567 8901',
    anosExperiencia: 6,
    estado: 'Activo',
    materiaPrincipal: 'Inglés',
    cargaHoraria: [
      {
        id: 'ch11',
        materia: 'Inglés',
        dia: 'Lunes',
        curso: '2do',
        paralelo: 'A',
        horaInicio: '14:00',
        horaFin: '15:30',
        horasSemana: 1.5
      },
      {
        id: 'ch12',
        materia: 'Inglés',
        dia: 'Miércoles',
        curso: '2do',
        paralelo: 'A',
        horaInicio: '14:00',
        horaFin: '15:30',
        horasSemana: 1.5
      },
      {
        id: 'ch13',
        materia: 'Inglés',
        dia: 'Viernes',
        curso: '2do',
        paralelo: 'B',
        horaInicio: '14:00',
        horaFin: '15:30',
        horasSemana: 1.5
      }
    ]
  },
  {
    id: '6',
    nombreCompleto: 'Juan Pérez',
    correo: 'juan.perez@ecis.edu',
    telefono: '+593 99 678 9012',
    anosExperiencia: 10,
    estado: 'Activo',
    materiaPrincipal: 'Educación Física',
    cargaHoraria: [
      {
        id: 'ch14',
        materia: 'Educación Física',
        dia: 'Martes',
        curso: '1ro',
        paralelo: 'A',
        horaInicio: '15:00',
        horaFin: '16:30',
        horasSemana: 1.5
      },
      {
        id: 'ch15',
        materia: 'Educación Física',
        dia: 'Jueves',
        curso: '1ro',
        paralelo: 'A',
        horaInicio: '15:00',
        horaFin: '16:30',
        horasSemana: 1.5
      }
    ]
  }
];

// Datos mock de administrativos
let administrativosData: Administrativo[] = [
  {
    id: '1',
    nombreCompleto: 'María Elena Rojas',
    correo: 'maria.rojas@ecis.edu',
    telefono: '+593 99 111 2222',
    anosExperiencia: 10,
    estado: 'Activo',
    cargoPrincipal: 'Directora Académica',
    departamentos: ['Dirección', 'Coordinación Académica'],
    horasSemana: 40
  },
  {
    id: '2',
    nombreCompleto: 'Jorge Fernández',
    correo: 'jorge.fernandez@ecis.edu',
    telefono: '+593 99 222 3333',
    anosExperiencia: 8,
    estado: 'Activo',
    cargoPrincipal: 'Coordinador de Disciplina',
    departamentos: ['Coordinación Académica', 'Bienestar Estudiantil'],
    horasSemana: 40
  },
  {
    id: '3',
    nombreCompleto: 'Carmen Vásquez',
    correo: 'carmen.vasquez@ecis.edu',
    telefono: '+593 99 333 4444',
    anosExperiencia: 12,
    estado: 'Activo',
    cargoPrincipal: 'Secretaria General',
    departamentos: ['Dirección', 'Administración'],
    horasSemana: 40
  },
  {
    id: '4',
    nombreCompleto: 'Luis Morales',
    correo: 'luis.morales@ecis.edu',
    telefono: '+593 99 444 5555',
    anosExperiencia: 6,
    estado: 'Activo',
    cargoPrincipal: 'Administrador de Sistemas',
    departamentos: ['Tecnología', 'Administración'],
    horasSemana: 40
  },
  {
    id: '5',
    nombreCompleto: 'Patricia Sánchez',
    correo: 'patricia.sanchez@ecis.edu',
    telefono: '+593 99 555 6666',
    anosExperiencia: 9,
    estado: 'Activo',
    cargoPrincipal: 'Coordinadora de Primaria',
    departamentos: ['Coordinación Académica'],
    horasSemana: 40
  },
  {
    id: '6',
    nombreCompleto: 'Fernando Torres',
    correo: 'fernando.torres@ecis.edu',
    telefono: '+593 99 666 7777',
    anosExperiencia: 7,
    estado: 'Activo',
    cargoPrincipal: 'Contador',
    departamentos: ['Administración', 'Finanzas'],
    horasSemana: 40
  }
];

// Lista de materias disponibles
export const MATERIAS = [
  'Matemáticas',
  'Ciencias Naturales',
  'Lengua y Literatura',
  'Historia',
  'Inglés',
  'Educación Física',
  'Arte',
  'Música',
  'Informática'
].sort();

// Lista de días
export const DIAS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'] as const;

// Lista de cursos
export const CURSOS = [
  '1ro', '2do', '3ro', '4to', '5to', '6to', // Primaria
  '1ro Sec', '2do Sec', '3ro Sec', '4to Sec' // Secundaria
];

// Lista de paralelos
export const PARALELOS = ['A', 'B', 'C'];

// Departamentos disponibles
export const DEPARTAMENTOS = [
  'Dirección',
  'Coordinación Académica',
  'Bienestar Estudiantil',
  'Administración',
  'Tecnología',
  'Finanzas',
  'Recursos Humanos'
];

// Funciones para calcular horas
function calcularHoras(horaInicio: string, horaFin: string): number {
  const [h1, m1] = horaInicio.split(':').map(Number);
  const [h2, m2] = horaFin.split(':').map(Number);
  const minutos1 = h1 * 60 + m1;
  const minutos2 = h2 * 60 + m2;
  return (minutos2 - minutos1) / 60;
}

function calcularTotalHoras(cargas: CargaHoraria[]): number {
  return cargas.reduce((total, carga) => {
    const horas = calcularHoras(carga.horaInicio, carga.horaFin);
    return total + horas;
  }, 0);
}

// API Profesores
export const profesoresApi = {
  async getAll(): Promise<Profesor[]> {
    await delay();
    return profesoresData.map(p => ({
      ...p,
      cargaHoraria: p.cargaHoraria.map(ch => ({
        ...ch,
        horasSemana: calcularHoras(ch.horaInicio, ch.horaFin)
      }))
    }));
  },

  async getById(id: string): Promise<Profesor | null> {
    await delay();
    const profesor = profesoresData.find(p => p.id === id);
    if (!profesor) return null;
    return {
      ...profesor,
      cargaHoraria: profesor.cargaHoraria.map(ch => ({
        ...ch,
        horasSemana: calcularHoras(ch.horaInicio, ch.horaFin)
      }))
    };
  },

  async create(profesor: Omit<Profesor, 'id'>): Promise<Profesor> {
    await delay();
    const nuevo: Profesor = {
      ...profesor,
      id: Date.now().toString(),
      cargaHoraria: profesor.cargaHoraria || []
    };
    profesoresData.push(nuevo);
    return nuevo;
  },

  async update(id: string, profesor: Partial<Profesor>): Promise<Profesor | null> {
    await delay();
    const index = profesoresData.findIndex(p => p.id === id);
    if (index === -1) return null;
    profesoresData[index] = { ...profesoresData[index], ...profesor };
    return profesoresData[index];
  },

  async delete(id: string): Promise<boolean> {
    await delay();
    const index = profesoresData.findIndex(p => p.id === id);
    if (index === -1) return false;
    profesoresData.splice(index, 1);
    return true;
  },

  async addCargaHoraria(profesorId: string, carga: Omit<CargaHoraria, 'id' | 'horasSemana'>): Promise<CargaHoraria> {
    await delay();
    const profesor = profesoresData.find(p => p.id === profesorId);
    if (!profesor) throw new Error('Profesor no encontrado');
    
    const horas = calcularHoras(carga.horaInicio, carga.horaFin);
    const nuevaCarga: CargaHoraria = {
      ...carga,
      id: Date.now().toString(),
      horasSemana: horas
    };
    
    profesor.cargaHoraria.push(nuevaCarga);
    return nuevaCarga;
  },

  async deleteCargaHoraria(profesorId: string, cargaId: string): Promise<boolean> {
    await delay();
    const profesor = profesoresData.find(p => p.id === profesorId);
    if (!profesor) return false;
    const index = profesor.cargaHoraria.findIndex(ch => ch.id === cargaId);
    if (index === -1) return false;
    profesor.cargaHoraria.splice(index, 1);
    return true;
  },

  getTotalHoras(profesorId: string): number {
    const profesor = profesoresData.find(p => p.id === profesorId);
    if (!profesor) return 0;
    return calcularTotalHoras(profesor.cargaHoraria);
  }
};

// API Administrativos
export const administrativosApi = {
  async getAll(): Promise<Administrativo[]> {
    await delay();
    return [...administrativosData];
  },

  async getById(id: string): Promise<Administrativo | null> {
    await delay();
    return administrativosData.find(a => a.id === id) || null;
  },

  async create(administrativo: Omit<Administrativo, 'id'>): Promise<Administrativo> {
    await delay();
    const nuevo: Administrativo = {
      ...administrativo,
      id: Date.now().toString()
    };
    administrativosData.push(nuevo);
    return nuevo;
  },

  async update(id: string, administrativo: Partial<Administrativo>): Promise<Administrativo | null> {
    await delay();
    const index = administrativosData.findIndex(a => a.id === id);
    if (index === -1) return null;
    administrativosData[index] = { ...administrativosData[index], ...administrativo };
    return administrativosData[index];
  },

  async delete(id: string): Promise<boolean> {
    await delay();
    const index = administrativosData.findIndex(a => a.id === id);
    if (index === -1) return false;
    administrativosData.splice(index, 1);
    return true;
  }
};
