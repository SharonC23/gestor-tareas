import { Component } from '@angular/core';
import { InicioComponent } from './paginas/inicio/inicio.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [InicioComponent],
  templateUrl: './app.component.html'
})
export class AppComponent {}
