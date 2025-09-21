import { CommonModule } from '@angular/common';
import { TuiRoot } from '@taiga-ui/core';
import { Component } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { CadastroComponent } from './components/cadastro/cadastro.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, TuiRoot, RouterOutlet, RouterLink],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  //   protected menuItems = [
  //   { label: 'Home', path: '' },
  //   { label: 'Cadastro', path: 'cadastro' },
  //   { label: 'Relatórios', path: 'relatorios' },
  //   { label: 'Configurações', path: 'configuracoes' },
  // ];
  // constructor(private router: Router) {}
  // onNavigate(item: { label: string; path: string }) {
  //   this.router.navigate([item.path]);
  // }
}
