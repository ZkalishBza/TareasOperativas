<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Models\Tarea;
use App\Models\Unidad;
use App\Models\UsuarioTarea;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Carbon;

class PageController extends Controller
{
   public function dashboard()
    {
        $user = auth()->user();

        // Si no hay usuario autenticado
        if (!$user) {
            return redirect()->route('login');
        }

        // Redirección según el rol
        switch ($user->role_id) {
            case 1:
                return redirect('/DashboardTarea');
            case 2:
                return redirect('/usuarios_tarea');
            case 3:
                return redirect('/usuarioTarea');
            default:
                return Inertia::render('Dashboard', [
                    'user' => $user,
                ]);
        } 
    
    }

   public function dashboardTarea(Request $request)
{
    $fecha = $request->input('fecha');

    $query = UsuarioTarea::with([
        'tarea.unidad',
        'usuario',
        'evidencias',
        'insumos.insumo',
        'asignador'
    ]);

    if ($fecha) {
        $query->whereDate('fecha_hora', $fecha);
    } else {
        $query->whereDate('fecha_hora', Carbon::today());
    }

    $tareas = $query->get();

    return Inertia::render('DashboardTarea', [
        'tareas' => $tareas,
        'fechaActual' => $fecha ?? Carbon::today()->toDateString(),
    ]);
}

}
