import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Cliente {
  id?: number;
  nome: string;
  cpf_cnpj: string;
  email: string;
  cep: string;
  logradouro: string;
  numero: string;
  complemento?: string;
  bairro: string;
  cidade: string;
  estado: string; // Mantido 'estado' para alinhar com o seu formControlName
}

@Injectable({ providedIn: 'root' })
export class ClienteService {
  // Ajustado para garantir que aponta para o Laravel (Porta 8000)
  private readonly apiBase = 'http://localhost:8000/api';

  constructor(private http: HttpClient) { }

  listar(): Observable<Cliente[]> {
    return this.http.get<Cliente[]>(`${this.apiBase}/clientes`);
  }

  buscarPorId(id: number | string): Observable<Cliente> {
    return this.http.get<Cliente>(`${this.apiBase}/clientes/${id}`);
  }

  salvar(cliente: Cliente): Observable<Cliente> {
    // Se tiver ID, atualiza (PUT), se não, cria (POST)
    if (cliente.id) {
      return this.http.put<Cliente>(`${this.apiBase}/clientes/${cliente.id}`, cliente);
    }
    return this.http.post<Cliente>(`${this.apiBase}/clientes`, cliente);
  }

  excluir(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiBase}/clientes/${id}`);
  }

  // Busca o endereço via seu Backend (Ponte para BrasilAPI)
  buscarEndereco(cep: string): Observable<any> {
    // Remove caracteres especiais antes de enviar
    const cleanCep = cep.replace(/\D/g, '');
    return this.http.get<any>(`${this.apiBase}/cep/${cleanCep}`);
  }
}