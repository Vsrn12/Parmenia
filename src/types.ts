export type EspacioId = 'ludolfo' | 'benito' | 'area-verde';

export interface Espacio {
  id: EspacioId;
  nombre: string;
  corto: string;
  capacidad: number;
  tipo: 'auditorio' | 'exterior';
  descripcion: string;
  usos: string[];
  equipamiento: string[];
}

export type EstadoReserva = 'aprobada' | 'pendiente' | 'rechazada';
export type Rol = 'Alumno' | 'Docente' | 'Administrativo';

export interface Reserva {
  id: string;
  espacioId: EspacioId;
  titulo: string;
  solicitante: string;
  rol: Rol;
  fecha: string; // YYYY-MM-DD
  inicio: string; // HH:MM
  fin: string; // HH:MM
  aforo: number;
  tipo: string;
  equipamiento: string[];
  estado: EstadoReserva;
}

export type Pagina = 'inicio' | 'disponibilidad' | 'solicitar' | 'admin';
