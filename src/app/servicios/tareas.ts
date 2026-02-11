import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Tarea } from '../modelos/tarea.model';

@Injectable({ providedIn: 'root' })
export class TareasService {

  private tareas$ = new BehaviorSubject<Tarea[]>([]);

  obtenerTareas() {
    return this.tareas$.asObservable();
  }

  agregar(tarea: Tarea) {
    this.tareas$.next([
      ...this.tareas$.value,
      { ...tarea, id: Date.now().toString() }
    ]);
  }

  actualizar(tareaActualizada: Tarea) {
    const nuevas = this.tareas$.value.map(t =>
      t.id === tareaActualizada.id ? tareaActualizada : t
    );
    this.tareas$.next(nuevas);
  }
}
