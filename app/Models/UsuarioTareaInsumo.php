<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class UsuarioTareaInsumo extends Model
{
    use HasFactory;

    protected $table = 'usuario_tarea_insumos';

    protected $fillable = [
        'usuario_tarea_id',
        'insumo_id',
        'cantidad',
    ];

   
    public function insumo()
    {
        return $this->belongsTo(Insumo::class);
    }
}
