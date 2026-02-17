<?php

namespace App\Models;

use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Fortify\TwoFactorAuthenticatable;
use Laravel\Jetstream\HasProfilePhoto;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens;
    use HasFactory;
    use HasProfilePhoto;
    use Notifiable;
    use TwoFactorAuthenticatable;

    /**
     * The attributes that are mass assignable.
     *
     * @var array
     */
    protected $fillable = [
        'name',
        'email',
        'password',
        'activo',
        'role_id',
        'unidad_id'
    ];

    /**
     * The attributes that should be hidden for arrays.
     *
     * @var array
     */
    protected $hidden = [
        'password',
        'remember_token',
        'two_factor_recovery_codes',
        'two_factor_secret',
    ];

    /**
     * The attributes that should be cast to native types.
     *
     * @var array
     */
    protected $casts = [
        'email_verified_at' => 'datetime',
    ];

    /**
     * The accessors to append to the model's array form.
     *
     * @var array
     */
    protected $appends = [
        'profile_photo_url',
    ];

   public function rol()
{
    return $this->belongsTo(Rol::class, 'role_id'); // Correcto, coincide con tu columna
}


  public function unidad()
{
    return $this->belongsTo(Unidad::class, 'unidad_id'); // Correcto, coincide con tu columna
}


    public function tareasAsignadas()
        {
            return $this->belongsToMany(
                Tarea::class,
                'usuario_tarea',   // tabla pivot
                'usuario_id',      // columna en pivot que apunta a este User
                'tarea_id'         // columna que apunta a Tarea
            )
            ->withPivot('asignador_id', 'estado', 'fecha_hora')
            ->withTimestamps();
        }


        public function tareasAsignadasPorMi()
            {
                return $this->belongsToMany(
                    Tarea::class,
                    'usuario_tarea',   // tabla pivot
                    'asignador_id',    // columna en pivot que apunta a este User
                    'tarea_id'         // columna que apunta a Tarea
                )
                ->withPivot('usuario_id', 'estado', 'fecha_hora')
                ->withTimestamps();
            }


    public function detalles()
    {
        return $this->belongsToMany(Detalle::class, 'usuario_detalle')
                    ->withPivot('estado')
                    ->withTimestamps();
    }

}
