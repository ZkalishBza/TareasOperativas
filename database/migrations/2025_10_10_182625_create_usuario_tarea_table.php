<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateUsuarioTareaTable extends Migration
{
    public function up()
    {
        Schema::create('usuario_tarea', function (Blueprint $table) {
            $table->id();
            $table->foreignId('tarea_id')->constrained('tareas');
            $table->datetime('fecha_hora');
            $table->time('tarea_inicio')->nullable();
            $table->time('tarea_fin')->nullable();
            $table->text('status')->default('Sin Tomar');
            $table->foreignId('usuario_id')->constrained('users'); // quien la realiza
            $table->foreignId('asignador_id')->constrained('users'); // quien la asigna
            $table->timestamps();
        });
    }

    public function down()
    {
        Schema::dropIfExists('usuario_tarea');
    }
}
