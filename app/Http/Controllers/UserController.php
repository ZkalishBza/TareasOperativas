<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Unidad;
use App\Models\Rol;

use Inertia\Inertia;
use Illuminate\Support\Facades\Hash;


class UserController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
   public function index()
{
    $user = auth()->user();

    // Base de la consulta de usuarios
    $usersQuery = User::where('activo', true)
        ->with('rol:id,nombre') // usamos la relación en lugar de join
        ->orderBy('id', 'asc');

    // Condiciones según el rol
    if ($user->role_id == 2) {
        $usersQuery->where('unidad_id', $user->unidad_id);
    }

    // Ejecutamos la consulta
    $users = $usersQuery->get(['id', 'name', 'email', 'role_id', 'unidad_id']);

    // Roles: si es rol 2, solo mostramos el id=3
    $roles = ($user->role_id == 2)
        ? Rol::select('id', 'nombre')->where('id', 3)->get()
        : Rol::select('id', 'nombre')->get();

    // Unidades: si es rol 2, solo su unidad
    $unidades = Unidad::where('activa', true)
        ->when($user->role_id == 2, fn($q) => $q->where('id', $user->unidad_id))
        ->orderBy('id', 'asc')
        ->get(['id', 'nombre']);

    return Inertia::render('User/Index', [
        'users' => $users->map(fn($u) => [
            'id' => $u->id,
            'name' => $u->name,
            'email' => $u->email,
            'rol_nombre' => $u->rol->nombre ?? 'Sin rol',
        ]),
        'roles' => $roles,
        'unidades' => $unidades,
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
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email',
            'role_id' => 'required|exists:roles,id',
            'unidad_id' => 'required|exists:unidades,id',
            'password' => 'required|min:6',
        ]);
       
        User::create([
            'name' => $request->name,
            'email' => $request->email,
            'role_id' => $request->role_id,
            'unidad_id' => $request->unidad_id,
            'password' => Hash::make($request->password),
            'activo' => true,
        ]);

        return back()->with('success', 'Usuario creado correctamente');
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
        $user = User::findOrFail($id);

        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email,' . $user->id,
            'role_id' => 'required|exists:roles,id',
            'unidad_id' => 'required|exists:unidades,id',
            'password' => 'nullable|min:6',
        ]);

        $user->name = $request->name;
        $user->email = $request->email;        
        $user->unidad_id = $request->unidad_id;
        $user->role_id = $request->role_id;

        if ($request->password) {
            $user->password = Hash::make($request->password);
        }

        $user->save();

        return back()->with('success', 'Usuario actualizado correctamente');
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function destroy($id)
    {
        $user = User::findOrFail($id);
        $user->activo = false;
        $user->save();

        return back()->with('success', 'Usuario eliminado correctamente');
    }
}
