import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TarefaService, Tarefa } from '../tarefa.service';

@Component({
  selector: 'app-lista-tarefas',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl:'./lista-tarefas.html',
   styleUrl: './lista-tarefas.css'
})
export class ListaTarefasComponent {
  tarefas: Tarefa[] = [];

  constructor(private tarefaService: TarefaService) {}

  ngOnInit() {
    this.tarefas = this.tarefaService.listar();
  }

  remover(i: number) {
    this.tarefaService.remover(i);
  }

  concluir(i: number) {
    this.tarefaService.marcarConcluida(i);
  }
}
