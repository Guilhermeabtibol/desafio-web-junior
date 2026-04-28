<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Cliente extends Model
{
    use HasFactory;

    protected $fillable = [
        'nome', 'cpf_cnpj', 'email', 'cep', 'logradouro',
        'numero', 'complemento', 'bairro', 'cidade', 'estado'
    ];
}