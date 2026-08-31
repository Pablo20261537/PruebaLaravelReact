<?php

namespace App\Services;

use Illuminate\Http\Client\Response;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Session;
use RuntimeException;

class FastApiService
{
    private string $baseUrl;

    public function __construct()
    {
        $this->baseUrl = rtrim(
            config('services.fastapi.url', 'http://127.0.0.1:8000'),
            '/'
        );
    }

    /**
     * Obtener el JWT actual de la sesión.
     */
    private function obtenerToken(): string
    {
        $token = Session::get('fastapi_token');
        // $token = $response->json('token');

        if (!$token) {
            throw new RuntimeException(
                'No existe un JWT de FastAPI en la sesión.'
            );
        }

        return $token;
    }

    /**
     * Pedir un nuevo JWT a FastAPI.
     */
    private function renovarToken(): string
    {
        $response = Http::post("{$this->baseUrl}/token",['user_id' => auth()->id()]);

        if ($response->failed()) {
            throw new RuntimeException(
                'No se pudo renovar el JWT de FastAPI.'
            );
        }

        $token = $response->json('token');

        if (!$token) {
            throw new RuntimeException(
                'FastAPI no devolvió un JWT válido.'
            );
        }

        // Session::put('fastapi_token', $token);
        Session::put('fastapi_token', $response->json('token'));

        return $token;
    }

    /**
     * Enviar petición autenticada a FastAPI.
     *
     * Si FastAPI devuelve 401:
     * 1. Renueva el JWT.
     * 2. Reintenta la petición una sola vez.
     */
    private function request(
        string $method,
        string $endpoint,
        array $data = []
    ): Response {
        $token = $this->obtenerToken();

        $response = $this->sendRequest(
            $method,
            $endpoint,
            $token,
            $data
        );

        if ($response->status() !== 401) {
            return $response;
        }

        // JWT expirado → renovar
        $token = $this->renovarToken();

        // Reintentar una sola vez
        return $this->sendRequest(
            $method,
            $endpoint,
            $token,
            $data
        );
    }

    /**
     * Ejecutar la petición HTTP real.
     */
    private function sendRequest(
        string $method,
        string $endpoint,
        string $token,
        array $data = []
    ): Response {
        $url = "{$this->baseUrl}/" . ltrim($endpoint, '/');

        return Http::withToken($token)
            ->acceptJson()
            ->$method($url, $data);
    }

    /**
     * GET autenticado.
     */
    public function get(
        string $endpoint,
        array $query = []
    ): Response {
        return $this->request(
            'get',
            $endpoint,
            $query
        );
    }

    /**
     * POST autenticado.
     */
    public function post(
        string $endpoint,
        array $data = []
    ): Response {
        return $this->request(
            'post',
            $endpoint,
            $data
        );
    }

    public function put(
        string $endpoint,
        array $data = []
    ): Response {
        return $this->request(
            'put',
            $endpoint,
            $data
        );
    }

    public function delete(
        string $endpoint
    ) : Response{
        return $this->request(
            'delete',
            $endpoint
        );
    }
}
