<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateUsuarioDetalleEvidenciasTable extends Migration
{
    public function up()
    {
        Schema::create('usuario_tarea_evidencias', function (Blueprint $table) {
            $table->id();
            $table->foreignId('usuario_tarea_id')->constrained('usuario_tarea');
            $table->string('tipo'); // 'foto' o 'video'
            $table->string('url');  // ruta del archivo
            $table->timestamps();
        });
    }

    public function down()
    {
        Schema::dropIfExists('usuario_tarea_evidencias');
    }
}
