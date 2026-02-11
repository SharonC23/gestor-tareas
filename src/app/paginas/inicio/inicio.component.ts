import { Component } from '@angular/core';
import { FormularioTareaComponent } from '../../componentes/formulario-tarea/formulario-tarea.component';
import { ListaTareasComponent } from '../../componentes/lista-tareas/lista-tareas.component';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [FormularioTareaComponent, ListaTareasComponent],
  templateUrl: './inicio.component.html'
})
export class InicioComponent {}
