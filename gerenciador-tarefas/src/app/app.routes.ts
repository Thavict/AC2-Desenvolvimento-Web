import { Routes } from '@angular/router';
import { CadastrarTarefaComponent } from './cadastrar-tarefa/cadastrar-tarefa.component';
import { ListaTarefasComponent } from './lista-tarefas/lista-tarefas.component';

export const appRoutes: Routes = [
  { path: '', component: CadastrarTarefaComponent },
  { path: 'lista', component: ListaTarefasComponent }
];
