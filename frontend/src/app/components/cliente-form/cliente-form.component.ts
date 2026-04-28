import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ClienteService } from '../../services/cliente.service';

@Component({
  selector: 'app-cliente-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './cliente-form.component.html'
})
export class ClienteFormComponent implements OnInit {
  form!: FormGroup;
  loading = false;    // Para o carregamento dos dados em modo edição
  loadingCep = false; // Feedback visual específico para a busca de CEP
  saving = false;
  editMode = false;

  constructor(
    private fb: FormBuilder,
    private clienteService: ClienteService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit() {
    this.form = this.fb.group({
      id: [null],
      nome: ['', Validators.required],
      documento: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      cep: ['', [Validators.required, Validators.pattern(/^[0-9]{8}$/)]], // Validação para 8 dígitos
      logradouro: ['', Validators.required],
      numero: ['', Validators.required],
      complemento: [''],
      bairro: ['', Validators.required],
      cidade: ['', Validators.required],
      uf: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(2)]]
    });

    const id = this.route.snapshot.params['id'];
    if (id) {
      this.editMode = true;
      this.loading = true;
      this.clienteService.buscarPorId(id).subscribe({
        next: (cliente) => {
          this.form.patchValue(cliente);
          this.loading = false;
        },
        error: () => this.loading = false
      });
    }
  }

  // Lógica de busca automática via Backend
  onCepBlur() {
    const cepValue = this.form.get('cep')?.value;
    let cep = cepValue?.replace(/\D/g, '');
    
    if (cep?.length !== 8) return;

    this.loadingCep = true; // Ativa o spinner de feedback visual no CEP
    
    this.clienteService.buscarEndereco(cep).subscribe({
      next: (res) => {
        this.form.patchValue({
          logradouro: res.street || res.logradouro,
          bairro: res.neighborhood || res.bairro,
          cidade: res.city || res.localidade || res.cidade,
          estado: res.state || res.uf || res.estado
        });
        this.loadingCep = false;
      },
      error: (err) => {
        console.error('Erro na BrasilAPI via Backend:', err);
        this.loadingCep = false;
        // Opcional: alert('CEP não encontrado.');
      }
    });
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched(); // Mostra erros de validação se o usuário tentar salvar vazio
      return;
    }
    
    this.saving = true;
    this.clienteService.salvar(this.form.value).subscribe({
      next: () => {
        alert('Cliente salvo com sucesso!');
        this.router.navigate(['/']);
      },
      error: (err) => {
        console.error('Erro ao salvar:', err);
        this.saving = false;
        alert('Erro ao salvar cliente. Verifique o console.');
      }
    });
  }
}