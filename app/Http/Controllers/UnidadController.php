<?php

namespace App\Http\Controllers;

use App\Models\Unidad;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Storage;

class UnidadController extends Controller
{
    public function index()
    {

        $user = auth()->user();
        if ($user->role_id == 2) {
     
        $unidades = Unidad::where('activa',true)->where('id', $user->unidad_id)->orderBy('id', 'asc')->get();
    }else{
     
      $unidades = Unidad::where('activa',true)->orderBy('id', 'asc')->get();
    }

    
       


        return Inertia::render('Unidades/Index', [
            'unidades' => $unidades
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nombre' => 'required|string|max:255',
            'telefono' => 'nullable|string|max:20',
            'latitud' => 'nullable|numeric',
            'longitud' => 'nullable|numeric',
            'logo' => 'nullable|file|mimes:jpg,jpeg,png,webp|max:2048',
        ]);

        if ($request->hasFile('logo')) {
            $validated['logo'] = $request->file('logo')->store('logos', 'public');
        }

        Unidad::create($validated);

        return redirect()->back()->with('success', 'Unidad creada correctamente.');
    }

public function update(Request $request, $id)
{
    $unidad = Unidad::findOrFail($id);

    $validated = $request->validate([
        'nombre' => 'required|string|max:255',
        'telefono' => 'nullable|string|max:20',
        'latitud' => 'nullable|numeric',
        'longitud' => 'nullable|numeric',
        'logo' => 'nullable|file|mimes:jpg,jpeg,png,webp|max:2048',
    ]);

    if ($request->hasFile('logo')) {
        // Borrar logo anterior si existe
        if ($unidad->logo && Storage::disk('public')->exists($unidad->logo)) {
            Storage::disk('public')->delete($unidad->logo);
        }

        // Guardar nuevo
        $validated['logo'] = $request->file('logo')->store('logos', 'public');
    }

    
    $unidad->fill($validated);
    $unidad->save();

    return redirect()->back()->with('success', 'Unidad actualizada correctamente.');
}

   public function destroy($id)
{
    $unidad = Unidad::findOrFail($id);
    $unidad->activa = false;
    $unidad->save();

    return redirect()->route('unidades.index')->with('success', 'Unidad desactivada correctamente.');
}
}
