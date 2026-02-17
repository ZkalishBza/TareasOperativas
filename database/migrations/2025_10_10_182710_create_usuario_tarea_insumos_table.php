<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateUsuarioTareaInsumosTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
     Schema::create('usuario_tarea_insumos', function (Blueprint $table) {
    $table->id();
    $table->foreignId('usuario_tarea_id')->constrained('usuario_tarea')->onDelete('cascade');
    $table->foreignId('insumo_id')->constrained('insumos')->onDelete('cascade');
    $table->integer('cantidad')->default(1);
    $table->timestamps();
});
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('usuario_tarea_insumos');
    }
}
