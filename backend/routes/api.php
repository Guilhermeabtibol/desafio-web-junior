<?php

use App\Http\Controllers\ClienteController;
use App\Http\Controllers\CepController;
use Illuminate\Support\Facades\Route;

// Agrupa as rotas de cliente (Listar, Salvar, Ver, Editar, Excluir)
Route::apiResource('clientes', ClienteController::class)->except(['create', 'edit']);

// Rota única para o CEP usando o controller dedicado
Route::get('cep/{cep}', [CepController::class, 'consulta']);