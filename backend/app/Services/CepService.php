<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use Illuminate\Http\Client\RequestException;

class CepService
{
    private const BASE_URL = 'https://brasilapi.com.br/api/cep/v1/';

    public function buscarEndereco(string $cep): array
    {
        $cep = preg_replace('/[^0-9]/', '', $cep);

        try {
            $response = Http::get(self::BASE_URL . $cep);
            $response->throw();

            $data = $response->json();

            return [
                'success' => true,
                'data' => [
                    'cep'          => $data['cep'],
                    'logradouro'   => $data['street'] ?? '',
                    'bairro'       => $data['neighborhood'] ?? '',
                    'cidade'       => $data['city'] ?? '',
                    'estado'       => $data['state'] ?? '',
                ]
            ];
        } catch (RequestException $e) {
            return [
                'success' => false,
                'message' => 'CEP não encontrado ou inválido.'
            ];
        }
    }
}