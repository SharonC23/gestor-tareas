import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TarjetaTareaComponent } from '../tarjeta-tarea/tarjeta-tarea.component';
import { ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { Tarea } from '../../modelos/tarea.model';
import { TareasService } from '../../servicios/tareas';

@Component({
  selector: 'app-lista-tareas',
  standalone: true,
  imports: [CommonModule, TarjetaTareaComponent, ReactiveFormsModule],
  templateUrl: './lista-tareas.component.html'
})
export class ListaTareasComponent {

  tareas$: ReturnType<TareasService['obtenerTareas']>;
  tareaEditando: Tarea | null = null;

  form: ReturnType<FormBuilder['group']>;

  constructor(
    private tareasService: TareasService,
    private fb: FormBuilder
  ) {
    this.form = this.fb.group({
      id: [''],
      titulo: [''],
      descripcion: [''],
      estado: ['Pendiente']
    });
    this.tareas$ = this.tareasService.obtenerTareas();
  }

  abrirEdicion(tarea: Tarea) {
    this.tareaEditando = tarea;
    this.form.patchValue(tarea);
  }

  guardar() {
    this.tareasService.actualizar(this.form.value as Tarea);
    this.tareaEditando = null;
  }

  cerrar() {
    this.tareaEditando = null;
  }
}
