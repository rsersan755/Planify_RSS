import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { TruncatePipe } from '../../../pipes/truncate.pipe';

@Component({
  selector: 'app-tasklist',
  imports: [CommonModule],
  templateUrl: './tasklist.component.html',
  styleUrl: './tasklist.component.css'
})
export class TasklistComponent {

  

  buscarTarea(evento:Event):void{
    const capturar = evento.target as HTMLInputElement;
    const valorbusqueda = capturar.value;
    console.log()
  }



}
