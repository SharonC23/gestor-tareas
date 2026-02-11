import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tarea } from '../../modelos/tarea.model';

@Component({
  selector: 'app-tarjeta-tarea',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tarjeta-tarea.component.html'
})
export class TarjetaTareaComponent {
  @Input() tarea!: Tarea;
  @Output() editar = new EventEmitter<Tarea>();
}
  