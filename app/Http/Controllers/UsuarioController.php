<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\Http;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Services\FastApiService;
 
class UsuarioController extends Controller
{
    public function obtenerToken(){
        //LARAVEL HACE LA PETICION A FASTAPI, como si fuera con JS
        $response = Http::get("http://127.0.0.1:8000/token");

        return $response->json();
    }

     public function __construct(
        private FastApiService $fastApi
    ) {}

    public function obtenerUsuarios()
    {
        $usuariosResponse = $this->fastApi->get('/usuarios/');

    //      dd([
    //     'status' => $usuariosResponse->status(),
    //     'body' => $usuariosResponse->body(),
    //     'json' => $usuariosResponse->json(),
    // ]);


        if ($usuariosResponse->failed()) {
            return response()->json([
                'error' => 'FastAPI rechazó la petición'
            ], $usuariosResponse->status());
        }

        $usuarios = $usuariosResponse->json();

        return Inertia::render('Usuarios', [
            'usuarios' => $usuarios
        ]);
    }
    
    public function crearUsuario(Request $request){
        //Obtener nombre enviado por React
        $nombre = $request->input('nombre');
        $edad = $request->input('edad');


      $usuariosResponse = $this->fastApi->post('/usuarios', [
        'nombre' => $nombre,
        'edad' => $edad
        ]);

        //Verificar respuesta de FastAPI
        if($usuariosResponse->failed()){
            return back()->withErrors([
                'nombre' => 'FastAPI rechazo la creacion del usuario'
            ]);
        }

        //Regresa a la pagina
        return back();
    }

    public function actualizarEstatus(Request $request, $id){
        // dd('LLEGÓ A LARAVEL', $id, $request->all());

    $request ->validate([
        'activo' => 'required|integer|in:0,1'
    ]);

        $activo = $request->input('activo');

        $response =$this->fastApi->put("/usuarios/{$id}/estatus",['activo' => $activo]);

        if($response->failed()) {
            return back()->withErrors([
                'estatus' => 'No se pudo actualizar el estatus del usuario'
            ]);
        }

        return back();
    }

    public function eliminarUsuario($id){
        $response = $this->fastApi->delete("/usuarios/{$id}");

        if($response->failed()){
            return back()->withErrors([
                'usuario' => 'No se pudo eliminar el usuario'
            ]);
        }

        return back();
    }

    private function obtenerTokenFastAPI(){
        //Ya tenemos un token
        if(session()->has('fastapi_token')){
            return session('fastapi_token');
        }

        //No hay token,pedir uno a FASTAPI
        $response = Http::get('http://127.0.0.1:8000/token');

        if($response->failed()){
            abort(500,'No se pudo obtener el JWT de FASTAPI');
        }

        $token = $response->json('token');

        //Guardar el JWT en la sesion de Laravel
        session(['fastapi_token' => $token]);
        
        return $token;
    }

  /*  private function renovarTokenFastAPI(){
        //PEDIR NUEVO JWT
        $response = Http::get('httP://127.0.0.1:8000/token');

        if($response->failed()){
            abort(500,'No se pudo renovar el JWT de FastAPI');
        }

        $token = $response->json('token');

        //Guarda el nuevo Token
        session([
            'fastapi_token' => $token
        ]);
        return $token;
    }*/
}
