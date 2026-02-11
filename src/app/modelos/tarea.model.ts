export interface Tarea {
  id: string;
  titulo: string;
  descripcion: string;
  estado: 'Pendiente' | 'En progreso' | 'Completado';
}
