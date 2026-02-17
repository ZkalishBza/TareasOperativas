<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateUsuarioDetalleTable extends Migration
{
    public function up()
    {
        Schema::create('usuario_detalle', function (Blueprint $table) {
            $table->id();
            $table->foreignId('detalle_id')->constrained('detalles');
            $table->foreignId('usuario_tarea_id')->constrained('usuario_tarea');
            $table->foreignId('usuario_id')->constrained('users'); // quien lo realiza
            $table->timestamps();
        });
    }

    public function down()
    {
        Schema::dropIfExists('usuario_detalle');
    }
}
