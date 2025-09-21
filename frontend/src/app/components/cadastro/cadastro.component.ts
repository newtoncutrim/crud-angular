import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { cliente } from './cliente';
import { CrudClientService } from '../../services/crud-client.service';

@Component({
  selector: 'app-cadastro',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cadastro.component.html',
  styleUrls: ['./cadastro.component.scss'],
})
export class CadastroComponent {
  cliente: cliente = new cliente('', '', '', '');

  constructor(private crudClientService: CrudClientService) {}

  cadastrar() {
    this.crudClientService.cadastrar(this.cliente);
  }
}
