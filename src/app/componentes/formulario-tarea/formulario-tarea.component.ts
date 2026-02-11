import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { TareasService } from '../../servicios/tareas';

@Component({
  selector: 'app-formulario-tarea',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './formulario-tarea.component.html'
})
export class FormularioTareaComponent {

  form: ReturnType<FormBuilder['group']>;

  constructor(private fb: FormBuilder, private tareasService: TareasService) {
    this.form = this.fb.group({
      titulo: ['', Validators.required],
      descripcion: ['', Validators.required],
      estado: ['Pendiente']
    });
  }

  crear() {
    if (this.form.invalid) return;
    this.tareasService.agregar(this.form.value as any);
    this.form.reset({ estado: 'Pendiente' });
  }
}
