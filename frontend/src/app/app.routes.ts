import { Routes } from '@angular/router';
import { ClienteFormComponent } from './components/cliente-form/cliente-form.component';
import { ClienteListComponent } from './components/cliente-list/cliente-list.component';

export const routes: Routes = [
  // 1. Página Inicial: Agora exibe a lista de clientes cadastrados
  { path: '', component: ClienteListComponent },

  // 2. Rota para Novo Cadastro
  { path: 'clientes/novo', component: ClienteFormComponent },
  
  // 3. Rota para Edição: Recebe o ID como parâmetro
  { path: 'clientes/editar/:id', component: ClienteFormComponent },
  
  // 4. Fallback: Redireciona rotas inexistentes para a listagem
  { path: '**', redirectTo: '' }
];