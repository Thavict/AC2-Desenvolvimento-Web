import { Injectable } from '@angular/core';

export interface Tarefa {
  descricao: string;
  concluida: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class TarefaService {

  private tarefas: Tarefa[] = [];

  listar(): Tarefa[] {
    return this.tarefas;
  }

  adicionar(descricao: string) {
    const novaTarefa: Tarefa = { descricao, concluida: false };
    this.tarefas.push(novaTarefa);
  }

  remover(index: number) {
    this.tarefas.splice(index, 1);
  }

  marcarConcluida(index: number) {
    this.tarefas[index].concluida = true;
  }
}

