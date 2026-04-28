import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class CepService {
  private readonly API = 'http://localhost:8000/api/cep';

  constructor(private http: HttpClient) {}

  buscarCep(cep: string) {
    return this.http.get(`${this.API}/${cep}`);
  }
}