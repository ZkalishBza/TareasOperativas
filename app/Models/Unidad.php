<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Unidad extends Model
{
      protected $table = 'unidades';
    use HasFactory;

   protected $fillable = [
    'nombre',
    'telefono',
    'latitud',
    'longitud',
    'logo',
    'activa',
];
    

    public function tareas()
    {
        return $this->hasMany(Tarea::class);
    }
}
