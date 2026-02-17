<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Tarea extends Model
{
    use HasFactory;

    protected $fillable = ['unidad_id', 'titulo', 'descripcion','manual','activa'];
    protected $table = 'tareas'; 
    public function unidad()
    {
        return $this->belongsTo(Unidad::class);
    }

    public function detalles()
    {
        return $this->hasMany(Detalle::class);
    }

 public function usuarioTareas()
{
    return $this->hasMany(UsuarioTarea::class, 'tarea_id', 'id');
}




    public function insumos()
    {
        return $this->belongsToMany(Insumo::class, 'tarea_insumo')->withTimestamps();
    }
}
