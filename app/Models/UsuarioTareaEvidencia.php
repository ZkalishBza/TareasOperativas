<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class UsuarioTareaEvidencia extends Model
{
    use HasFactory;

    protected $fillable = ['usuario_tarea_id',
    'tipo',
    'url',
];

    public function UsuarioTarea()
    {
        return $this->belongsTo(UsuarioTarea::class);
    }
}
