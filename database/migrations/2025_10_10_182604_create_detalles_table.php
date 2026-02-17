<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateDetallesTable extends Migration
{
    public function up()
    {
        Schema::create('detalles', function (Blueprint $table) {
            $table->id();
            $table->string('detalle', 100);
            $table->text('descripcion')->nullable();
            $table->string('img')->nullable();
            $table->boolean('activa')->default(true);
            $table->foreignId('tarea_id')->constrained('tareas');
            
            $table->timestamps();
        });
    }

    public function down()
    {
        Schema::dropIfExists('detalles');
    }
}
