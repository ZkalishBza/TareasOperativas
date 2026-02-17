<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Detalle extends Model
{
    use HasFactory;

    protected $fillable = ['tarea_id', 'descripcion','detalle','activa','img'];

    public function tarea()
    {
        return $this->belongsTo(Tarea::class);
    }

    public function usuarios()
    {
        return $this->belongsToMany(User::class, 'usuario_detalle')
                    ->withPivot('estado') // completado o pendiente
                    ->withTimestamps();
    }

    public function evidencias()
    {
        return $this->hasMany(UsuarioDetalleEvidencia::class);
    }
}
