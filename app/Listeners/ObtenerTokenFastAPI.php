<?php

namespace App\Listeners;

use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;

use Illuminate\Auth\Events\Login;
use Illuminate\Support\Facades\Http;

class ObtenerTokenFastAPI
{
    /**
     * Create the event listener.
     */
    public function __construct()
    {
        //
    }

    /**
     * Handle the event.
     */

    /*EVENT Contiene informacion sobre el login, ejemplo $event->user es el usuario de Laravel que acaba de autenticarse
    asi puedes saber $user = $event->user lo cual podria ser id_usuario= 15 y nombre=Mendez*/ 
    public function handle(Login $event): void
    {
        //PEDIR JWT A FastAPI
        $response = Http::post('http://127.0.0.1:8000/token',['user_id' => $event->user->id]);

        if($response->failed()){
            return;
        }

        //EXTRAER JWT
        $token = $response->json('token');

        //dd($token);
      /*  dd([
    'id' => $event->user->id,
    'name' => $event->user->name,
    'email' => $event->user->email,
]);*/
        //Guardar en la sesion de Laravel
        session(['fastapi_token' =>$token]);
    }
}
