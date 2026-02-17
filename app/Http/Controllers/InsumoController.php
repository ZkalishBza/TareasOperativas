<?php

namespace App\Http\Controllers;

use App\Models\Insumo;
use Illuminate\Http\Request;

use Inertia\Inertia;

class InsumoController extends Controller
{
    public function index()
    {
        
        $insumos = Insumo::all();
        
         return Inertia::render('Insumos/Index', [
            'insumos' => $insumos,
           
        ]);
    }

    public function create()
    {
        
        
    }

    public function store(Request $request)
    {
       
       $request->validate([
            'nombre' => 'required|string|max:255',
            'descripcion' => 'nullable|string|max:500',
        ]);

        Insumo::create($request->all());
        return redirect()->back()->with('success', 'Insumo creado correctamente.');
    }

    public function edit($id)
    {
      
    }

    public function update(Request $request, $id)
    {
        $insumo = Insumo::findOrFail($id);

        $request->validate([
            'nombre' => 'required|string|max:255',
            'descripcion' => 'nullable|string|max:500',
        ]);

        $insumo->update($request->all());

        return redirect()->route('insumos.index')->with('success', 'Insumo actualizado correctamente.');
    }

    public function destroy($id)
    {
        $insumo = Insumo::findOrFail($id);
        $insumo->delete();

        return redirect()->route('insumos.index')->with('success', 'Insumo eliminado correctamente.');
    }
}
