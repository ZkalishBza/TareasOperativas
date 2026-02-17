<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\UnidadController;
use App\Http\Controllers\TareaController;
use App\Http\Controllers\DetalleController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\InsumoController;
use App\Http\Controllers\UserTareaController;
use App\Http\Controllers\UsuarioTareaInsumosController;



Route::middleware(['auth', 'superadmin'])->group(function () {
  
    Route::resource('insumos',InsumoController::class);
    
    Route::post('unidades/{unidad}/tareas/agregar-multiples', [TareaController::class, 'agregarMultiples'])->name('tareas.agregar-multiples');


});


Route::middleware(['auth', 'adminOsuperadmin'])->group(function () {

  Route::resource('unidades', UnidadController::class);
    Route::resource('user', UserController::class);

    Route::prefix('unidades/{unidad}')->as('unidades.')->group(function () {
        Route::resource('tareas', TareaController::class);

        // Detalles anidados dentro de tareas
        Route::prefix('tareas/{tarea}')->as('tareas.')->group(function () {
            Route::resource('detalles', DetalleController::class);
        });
    });



Route::resource('usuarios_tarea', UserTareaController::class);
Route::resource('usuarioTarea',UsuarioTareaInsumosController::class);
Route::post('/usuarioTareaEvidencias/subir', [UsuarioTareaInsumosController::class, 'subir'])
    ->name('usuarioTarea.subir');
Route::post('/usuario-tarea/insumos', [UsuarioTareaInsumosController::class, 'guardarInsumos'])
    ->name('usuarioTarea.guardarInsumos');

   Route::get('/usuarioTarea/{id}/getDetalles', [UsuarioTareaInsumosController::class, 'getDetalles'])
        ->name('usuarioTarea.getDetalles');
Route::get('/usuario-tarea/{id}/insumos', [UsuarioTareaInsumosController::class, 'obtenerInsumos'])
    ->name('usuarioTarea.obtenerInsumos');

Route::post('/usuario-tarea/insumo/eliminar', [UsuarioTareaInsumosController::class, 'eliminarInsumo'])
    ->name('usuarioTarea.eliminarInsumo');

Route::post('/usuarioTarea/{id}/iniciar', [UsuarioTareaInsumosController::class, 'iniciarTarea'])
    ->name('usuarioTarea.iniciarTarea');

    
Route::post('/usuarioTarea/{id}/finalizar', [UsuarioTareaInsumosController::class, 'finalizarTarea'])
    ->name('usuarioTarea.finalizar');


Route::get('/usuarios_tareaActual/{usuario}', [UserTareaController::class, 'tareasPorUsuario']);

});


Route::view('/', 'index');

Route::get('dashboard', [App\Http\Controllers\PageController::class, 'dashboard'])
    ->middleware('auth:sanctum')
    ->name('dashboard');

Route::get('DashboardTarea', [App\Http\Controllers\PageController::class, 'dashboardTarea'])
    ->middleware('auth:sanctum')
    ->name('dashboardTarea');



