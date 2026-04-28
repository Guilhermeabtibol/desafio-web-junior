<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class CepController extends Controller
{
    public function consulta($cep)
    {
        // Remove traços ou espaços
        $cep = preg_replace('/[^0-9]/', '', $cep);

        // Chama a BrasilAPI (Requisito do desafio)
        $response = Http::get("https://brasilapi.com.br/api/cep/v1/{$cep}");

        if ($response->failed()) {
            return response()->json(['error' => 'CEP não encontrado'], 404);
        }

        return $response->json();
    }
}