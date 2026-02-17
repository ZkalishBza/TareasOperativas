<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Unidad;
use App\Models\Tarea;
use App\Models\Detalle;
use Illuminate\Support\Facades\Storage;

class DetalleController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
public function index(Unidad $unidad, Tarea $tarea)
    {
 

    $detalles = $tarea->detalles()->where('activa', true)->get();

    return Inertia::render('Detalles/Index', [
        'unidad' => $unidad,
        'tarea' => $tarea,
        'detalles' => $detalles
    ]);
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
       

        // Validar los datos
        $request->validate([
            'tarea_id' => 'required|exists:tareas,id',
            'detalle' => 'required|string|max:500',
            'descripcion' => 'required|string|max:500',
        ]);
        
          $manualPath = null;
    if ($request->hasFile('img')) {
        $manualPath = $request->file('img')->store('detalles', 'public');
    }

        
        // Crear el detalle
        Detalle::create([
            'tarea_id' => $request->tarea_id,
            'detalle' => $request->detalle,
            'descripcion' => $request->descripcion,
            'img' => $manualPath, 
        ]);
        
        // Redirigir o responder con éxito
        return back()->with('success', 'Detalle agregado correctamente');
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
   

public function update(Request $request, $unidadId, $tareaId, $detalleId)
{
    
    $request->validate([
        'detalle' => 'required|string|max:500',
        'descripcion' => 'required|string|max:500',
        // si sigues usando tarea_id podrías validar que existe o quitarlo
    ]);
     $detalle = Detalle::findOrFail($detalleId);

      if ($request->hasFile('img')) {
           
            if ($detalle->img) {
                Storage::disk('public')->delete($detalle->img);
            }
            $detalle->img = $request->file('img')->store('detalles', 'public');
        }
    
    // opcional: verificar que el detalle pertenece a la tarea
    if ($detalle->tarea_id !== (int) $tareaId) {
        abort(404);
    }
     
    $detalle->update([
        'detalle' => $request->detalle,
        'descripcion' => $request->descripcion,
        // 'tarea_id' => $request->tarea_id, // usualmente no necesario si está anidado
    ]);


    return back()->with('success', 'Detalle actualizado correctamente');
}



    /**
     * Remove the specified resource from storage.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
   public function destroy($detalleid)
    {

       
    $detalle = Detalle::findOrFail($detalleid);


    $detalle->update(['activa' => false]);
    
        
        return back()->with('success', 'Detalle eliminado correctamente');
    }

    public function agregarMultiples(Request $request, Unidad $unidad, Tarea $tarea)
{
    $request->validate([
        'detalles' => 'required|array',
        'detalles.*.detalle' => 'required|string|max:500',
        'detalles.*.descripcion' => 'nullable|string|max:500',
    ]);

    foreach ($request->detalles as $detalleData) {
        $tarea->detalles()->create([
            'detalle' => $detalleData['detalle'],
            'descripcion' => $detalleData['descripcion'] ?? null,
        ]);
    }

    return back()->with('success', 'Detalles agregados correctamente');
}

}
