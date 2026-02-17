<?php
namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Models\Tarea;
use App\Models\Unidad;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class TareaController extends Controller
{
    public function index(Unidad $unidad)
    {
        
        $tareas = Tarea::where('unidad_id', $unidad->id)
                       ->where('activa', true)
                       ->orderBy('id', 'desc')
                       ->get();
        $unidades = Unidad::all();
        $todasLasTareas = Tarea::where('activa', true)
            ->with('unidad') // Carga la relación
            ->orderBy('id', 'desc')
            ->get()
            ->map(function ($tarea) {
                $nombreUnidad = $tarea->unidad->nombre ?? 'Sin unidad';
                $tarea->titulo = "{$tarea->titulo} - {$nombreUnidad}";
                return $tarea;
            });
       

        return Inertia::render('Tareas/Index', [
            'unidad' => $unidad,
            'tareas' => $tareas,
            "todasLasTareas" => $todasLasTareas,
            'userId' =>auth()->id(),
        ]);
    }

    public function create(Unidad $unidad)
    {
        return Inertia::render('Tareas/Create', [
            'unidad' => $unidad
        ]);
    }

    public function store(Request $request, Unidad $unidad)
    {
      
        $request->validate([
            'titulo' => 'required|string|max:255',
            'descripcion' => 'nullable|string',
            'manual' => 'nullable|file|mimes:pdf,doc,docx|max:10240', // hasta 10MB
        ]);

         $manualPath = null;
        if ($request->hasFile('manual')) {
            $manualPath = $request->file('manual')->store('manuales', 'public');
        }
        Tarea::create([
            'unidad_id' => $unidad->id,
            'titulo' => $request->titulo,
            'descripcion' => $request->descripcion,
            'manual' => $manualPath,
        ]);

        return redirect()->route('unidades.tareas.index', $unidad->id)
                         ->with('success', 'Tarea creada correctamente');
    }

    public function edit(Unidad $unidad, Tarea $tarea)
    {
        return Inertia::render('Tareas/Edit', [
            'unidad' => $unidad,
            'tarea' => $tarea
        ]);
    }

    public function update(Request $request, Unidad $unidad, Tarea $tarea)
    {
        $request->validate([
            'titulo' => 'required|string|max:255',
            'descripcion' => 'nullable|string',
             'manual' => 'nullable|file|mimes:pdf,doc,docx|max:10240',
        ]);

         if ($request->hasFile('manual')) {
            // Eliminar archivo anterior si existe
            if ($tarea->manual) {
                Storage::disk('public')->delete($tarea->manual);
            }
            $tarea->manual = $request->file('manual')->store('manuales', 'public');
        }

        $tarea->update($request->only('titulo', 'descripcion'));

        return redirect()->route('unidades.tareas.index', $unidad->id)
                         ->with('success', 'Tarea actualizada correctamente');
    }

    public function destroy(Unidad $unidad, Tarea $tarea)
    {
        $tarea->update(['activa' => false]);

        return redirect()->route('unidades.tareas.index', $unidad->id)
                         ->with('success', 'Tarea desactivada correctamente');
    }


public function agregarMultiples(Request $request, Unidad $unidad)
{
    $request->validate([
        'tareas' => 'required|array',
        'tareas.*' => 'exists:tareas,id',
    ]);

    $tareasSeleccionadas = $request->tareas;

    foreach ($tareasSeleccionadas as $tareaId) {
        $tareaOriginal = Tarea::find($tareaId);

        // Crear una nueva tarea para la unidad
        Tarea::create([
            'titulo' => $tareaOriginal->titulo,
            'descripcion' => $tareaOriginal->descripcion,
            'unidad_id' => $unidad->id,
            'activa' => true,
            // agrega cualquier otro campo que necesites copiar
        ]);
    }

    return back()->with('success', 'Tareas creadas correctamente para la unidad.');
}


}

