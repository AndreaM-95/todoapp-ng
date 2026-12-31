import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-labs',
  imports: [CommonModule],
  templateUrl: './labs.html',
  styleUrl: './labs.css',
})
export class Labs {
  welcome = 'Hola!';
  tareas = [
    'Paso 1: Instalar CLI',
    'Paso 2: Crear proyecto',
    'Paso 3: Levantar proyecto'
  ];
}
