<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Models\Insumo;
use Illuminate\Support\Carbon;
use Inertia\Inertia;
use App\Models\Tarea;
use App\Models\Unidad;
use App\Models\UsuarioTarea;
use App\Models\UsuarioTareaInsumo;
use Illuminate\Support\Facades\Storage;

class UsuarioTareaInsumosController extends Controller
{
    // Listar insumos asignados a usuarios en tareas
    public function index()
    {

    $hoy = Carbon::today();
    $tareas = Tarea::with([
            'usuarioTareas' => function($query) use ($hoy) {
                $query->where('usuario_id', auth()->id())
                    ->whereDate('fecha_hora', $hoy)
                    ->with(['usuario.unidad', 'asignador', 'insumos.insumo']);
            }
        ])
        ->where('unidad_id', 1)
        ->where('activa', true)
        ->whereHas('usuarioTareas', function ($query) use ($hoy) {
            $query->where('usuario_id', auth()->id())
                ->whereDate('fecha_hora', $hoy);
        })
        ->orderBy('id', 'desc')
        ->get();

        $insumos = Insumo::all();



    //dd($tareas);

             

           
       return Inertia::render('UsuarioTareaInsumos/Index', [
            'tareas' => $tareas,
            'insumos'=>$insumos,
         
           
        ]);
    }

    // Formulario para asignar insumo
    public function create()
    {
        
    }

    // Guardar insumo asignado
    public function store(Request $request)
    {
        $request->validate([
            'tarea_id' => 'required|exists:usuario_tarea,tarea_id',
            'usuario_id' => 'required|exists:users,id',
            'insumo_id' => 'required|exists:insumos,id',
            'cantidad' => 'required|numeric|min:1',
            'observaciones' => 'nullable|string|max:255',
        ]);

        DB::table('usuario_tarea_insumos')->insert([
            'tarea_id' => $request->tarea_id,
            'usuario_id' => $request->usuario_id,
            'insumo_id' => $request->insumo_id,
            'cantidad' => $request->cantidad,
            'observaciones' => $request->observaciones,
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        return redirect()->route('usuario_tarea_insumos.index')->with('success', 'Insumo asignado correctamente.');
    }

    // Editar insumo asignado
    public function edit($id)
    {
        $asignado = DB::table('usuario_tarea_insumos')->where('id', $id)->first();
        $insumos = Insumo::all();
        return view('usuario_tarea_insumos.edit', compact('asignado', 'insumos'));
    }

    // Actualizar insumo asignado
    public function update(Request $request, $id)
    {
        $request->validate([
            'insumo_id' => 'required|exists:insumos,id',
            'cantidad' => 'required|numeric|min:1',
            'observaciones' => 'nullable|string|max:255',
        ]);

        DB::table('usuario_tarea_insumos')->where('id', $id)->update([
            'insumo_id' => $request->insumo_id,
            'cantidad' => $request->cantidad,
            'observaciones' => $request->observaciones,
            'updated_at' => now(),
        ]);

        return redirect()->route('usuario_tarea_insumos.index')->with('success', 'Insumo actualizado correctamente.');
    }

    // Eliminar insumo asignado
    public function destroy($id)
    {
        DB::table('usuario_tarea_insumos')->where('id', $id)->delete();
        return redirect()->route('usuario_tarea_insumos.index')->with('success', 'Insumo eliminado correctamente.');
    }


     /**
     * Subir evidencia (foto) para una tarea asignada
     */
    public function subir(Request $request)
        {
            $request->validate([
                'usuario_tarea_id' => 'required|exists:usuario_tarea,id',
                'imagen' => 'required|file|image|max:4096', // hasta 4MB
            ]);

            // Guardar archivo en storage/app/public/evidencias
            $path = $request->file('imagen')->store('evidencias', 'public');

            // Registrar en la tabla usuario_tarea_evidencias
            \DB::table('usuario_tarea_evidencias')->insert([
                'usuario_tarea_id' => $request->usuario_tarea_id,
                'tipo' => 'foto',
                'url' => $path, // ejemplo: evidencias/archivo.jpg
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        return back()->with('success', 'Evidencia subida correctamente');
            
}


public function getDetalles($id)
{
    
    $tarea = Tarea::with([
        'detalles'
    ])->findOrFail($id);
   
    return response()->json([
        'tarea' => $tarea
    ]);
}


public function iniciarTarea(Request $request, $id)
{
    $tarea = UsuarioTarea::findOrFail($id);
    $tarea->tarea_inicio = now();
    $tarea->status = 'Tarea Tomada';
    $tarea->save();

  return back()->with('success', 'Tarea iniciada');
}


public function finalizarTarea(Request $request, $id)
{
    
    $tarea = UsuarioTarea::findOrFail($id);
    $tarea->tarea_fin = now();    
    $tarea->status = 'Tarea Finalizada';
    $tarea->save();

    return back()->with('success', 'Tarea Finalizada');
}



 public function guardarInsumos(Request $request)
    {
        $request->validate([
            'usuario_tarea_id' => 'required|exists:usuario_tarea,id',
            'insumos' => 'required|array',
            'insumos.*.insumo_id' => 'required|exists:insumos,id',
            'insumos.*.cantidad' => 'required|integer|min:1',
        ]);

        $usuarioTareaId = $request->usuario_tarea_id;

        foreach ($request->insumos as $insumoData) {
            // Si ya existe el insumo para esa tarea, sumamos la cantidad
            $registro = UsuarioTareaInsumo::firstOrNew([
                'usuario_tarea_id' => $usuarioTareaId,
                'insumo_id' => $insumoData['insumo_id'],
            ]);

            $registro->cantidad = ($registro->cantidad ?? 0) + $insumoData['cantidad'];
            $registro->save();
        }

        // Opcional: traer todos los insumos actualizados para devolverlos a Vue
        $insumosTarea = UsuarioTareaInsumo::with('insumo')
            ->where('usuario_tarea_id', $usuarioTareaId)
            ->get();

         return back()->with('success', 'insumo agregado');
    }

    public function obtenerInsumos($id)
{
    $insumos = UsuarioTareaInsumo::with('insumo')
        ->where('usuario_tarea_id', $id)
        ->get();

    return response()->json(['insumos' => $insumos]);
}




public function eliminarInsumo(Request $request)
{
    
    $registro = UsuarioTareaInsumo::find($request->id);

    if (! $registro) {
        return back()->with('success', 'insumo no encontrado ');
    }

    $registro->delete();

    return back()->with('success', 'insumo eliminado ');
}

}
