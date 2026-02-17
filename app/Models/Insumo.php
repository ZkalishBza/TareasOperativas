<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Insumo extends Model
{
    use HasFactory;

    protected $fillable = ['nombre', 'descripcion'];

    public function tareas()
    {
        return $this->belongsToMany(Tarea::class, 'tarea_insumo')->withTimestamps();
    }
}
