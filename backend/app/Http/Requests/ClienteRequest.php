<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class ClienteRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $clienteId = $this->route('cliente') ? $this->route('cliente')->id : null;

        return [
            'nome'       => 'required|string|max:255',
            'cpf_cnpj'   => 'required|string|max:18|unique:clientes,cpf_cnpj,' . $clienteId,
            'email'      => 'required|email|max:255|unique:clientes,email,' . $clienteId,
            'cep'        => 'required|string|max:9',
            'logradouro' => 'required|string|max:255',
            'numero'     => 'required|string|max:20',
            'complemento'=> 'nullable|string|max:255',
            'bairro'     => 'required|string|max:255',
            'cidade'     => 'required|string|max:255',
            'estado'     => 'required|string|size:2',
        ];
    }

    public function messages(): array
    {
        return [
            'cpf_cnpj.unique' => 'Este CPF/CNPJ já está cadastrado.',
            'email.unique'    => 'Este e-mail já está cadastrado.',
            'estado.size'     => 'O estado deve ter 2 caracteres (ex: SP).',
        ];
    }
}