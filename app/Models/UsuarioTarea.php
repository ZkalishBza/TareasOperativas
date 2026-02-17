<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class UsuarioTarea extends Model
{
    use HasFactory;

    protected $table = 'usuario_tarea';

    protected $fillable = [
        'tarea_id',
        'usuario_id',
        'asignador_id',
        'fecha_hora',
        'tarea_inicio',
        'tarea_fin'
    ];

    // Relación con la tarea
    public function tarea()
    {
        return $this->belongsTo(Tarea::class);
    }

    // Relación con el usuario que realiza la tarea
    public function usuario()
    {
        return $this->belongsTo(User::class, 'usuario_id');
    }

    // Relación con el usuario que asigna
    public function asignador()
    {
        return $this->belongsTo(User::class, 'asignador_id');
    }

    // Relación con insumos asignados
    public function insumos()
    {
        return $this->hasMany(UsuarioTareaInsumo::class);
    }
     public function usuarioTarea()
    {
        return $this->belongsTo(UsuarioTarea::class);
    }

    public function evidencias()
    {
        return $this->hasMany(UsuarioTareaEvidencia::class);
    }

}
