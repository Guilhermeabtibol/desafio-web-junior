import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  template: '<router-outlet></router-outlet>', // Isso renderiza as rotas (lista/formulário)
  standalone: true,
  imports: [RouterModule]
})
export class AppComponent {
  title = 'desafio-web-junior';
}