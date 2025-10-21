import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TarefaService } from '../tarefa.service';

@Component({
  selector: 'app-cadastrar-tarefa',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: 'cadastrar-tarefa.html',
  styleUrl: './cadastrar-tarefa.css'
})
export class CadastrarTarefaComponent {
  descricao: string = '';

  constructor(private tarefaService: TarefaService) {}

  cadastrar() {
    if (this.descricao.trim()) {
      this.tarefaService.adicionar(this.descricao);
      this.descricao = '';
    }
  }
}

