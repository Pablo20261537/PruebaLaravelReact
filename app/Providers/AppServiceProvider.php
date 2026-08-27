<?php

namespace App\Providers;

use App\Listeners\ObtenerTokenFastAPI;
use Illuminate\Auth\Events\Login;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\Facades\Vite;
use Illuminate\Support\ServiceProvider;


class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {

    /*Cuando ocurra:
    Login
    ejecuta:
    ObtenerTokenFastAPI*/
        Event::listen(
            Login::class,
            ObtenerTokenFastAPI::class
        );    
    Vite::prefetch(concurrency: 3);
    }
}
