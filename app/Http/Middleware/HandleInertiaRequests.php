<?php

namespace App\Http\Middleware;

use Inertia\Inertia;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Models\Rol;

class HandleInertiaRequests
{
    /**
     * Maneja las solicitudes Inertia y comparte props globales.
     */
    public function handle(Request $request, Closure $next)
    {

                // Compartir datos con todas las vistas Inertia
            Inertia::share([
    'auth' => function () {
        if (!Auth::check()) {
            return [
                'user' => null,
                'rol' => null,
            ];
        }

        $user = Auth::user();
        $rol = $user->rol ? $user->rol->nombre : null;

        return [
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
            ],
            'rol' => $rol,
        ];
    },
    'flash' => [
        'success' => fn() => request()->session()->get('success'),
        'error' => fn() => request()->session()->get('error'),
    ],
]);



        return $next($request);
    }
}
