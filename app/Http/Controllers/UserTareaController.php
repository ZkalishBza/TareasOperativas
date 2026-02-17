<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Rol;
use Inertia\Inertia;
use App\Models\Tarea;
use Illuminate\Support\Facades\DB; // <-- ¡Importante!

class UserTareaController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
{
    $user = auth()->user();


    // === Usuarios ===
    $usersQuery = User::where('activo', true)
        ->join('unidades', 'users.unidad_id', '=', 'unidades.id')
        ->where('role_id', 3) // usuarios tipo operador
        ->orderBy('users.id', 'asc');

    // Si NO es admin, filtra por su unidad
    if ($user->role_id != 1) {
     
        $usersQuery->where('users.unidad_id', $user->unidad_id);
    }
    
    $users = $usersQuery->get([
        'users.id',
        'users.name',
        'users.email',
        'users.role_id',
        'unidades.nombre as unidad', 
        'users.unidad_id'
    ]);
    
    // === Tareas ===
    $tareasQuery = Tarea::where('activa', true)
        ->orderBy('id', 'desc');

    if ($user->role_id != 1) {
        $tareasQuery->where('unidad_id', $user->unidad_id);
       
    }

    $tareas = $tareasQuery->get();


   return Inertia::render('UsuariosTarea/Index', [ 'users' => $users, 'userId' => auth()->id(), 'tareasUnidad'=>$tareas ]);
}



    /**
     * Show the form for creating a new resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\Response
     */
    public function store(Request $request)
    {
        $data = $request->validate([
            'tarea_id' => 'required|exists:tareas,id',
            'usuario_id' => 'required|exists:users,id',
            'fecha_hora' => 'required|date'
        ]);

        $user = User::find($request->usuario_id);
        $user->tareasAsignadas()->attach($request->tarea_id, [
            'asignador_id' => auth()->id(),
            'fecha_hora' => $request->fecha_hora
        ]);

        return response()->json([
            'message' => 'Tarea asignada',
            'tarea_id' => $request->tarea_id,
            'usuario_id' => $request->usuario_id
        ]);
    }

    /**
     * Display the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function show($id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function edit($id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, $id)
{
    // Validar que la fecha es obligatoria y formato correcto
    $request->validate([
        'fecha_hora' => 'required|date',
    ]);

    // Actualizar directamente usando el id de la tabla usuario_tarea
    $actualizado = DB::table('usuario_tarea')
        ->where('id', $id)
        ->update([
            'fecha_hora' => $request->fecha_hora,
            'updated_at' => now()
        ]);

    if ($actualizado) {
        return response()->json(['message' => 'Tarea actualizada correctamente']);
    } else {
        return response()->json(['message' => 'No se encontró la tarea o no hubo cambios'], 404);
    }
}



    /**
     * Remove the specified resource from storage.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function destroy($id)
        {

            DB::table('usuario_tarea_evidencias')->where('usuario_tarea_id', $id)->delete();
            DB::table('usuario_tarea')->where('id', $id)->delete();

            return response()->json(['message' => 'Tarea eliminada']);
        }


    public function tareasPorUsuario($usuarioId)
{
    $tareas = \DB::table('usuario_tarea')
        ->join('tareas', 'tareas.id', '=', 'usuario_tarea.tarea_id')
        ->join('users', 'users.id', '=', 'usuario_tarea.usuario_id')
        ->select(
            'usuario_tarea.id',
            'usuario_tarea.tarea_id',
            'usuario_tarea.usuario_id',
            'usuario_tarea.fecha_hora',
            'usuario_tarea.status',
            'tareas.titulo as tarea_nombre',
            'users.name as usuario_nombre'
        )
        ->where('usuario_id', $usuarioId)
        ->orderby('id')
        ->get();

    return response()->json($tareas);
}

}
