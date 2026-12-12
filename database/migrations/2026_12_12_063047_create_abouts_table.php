<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('abouts', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->text('description');
            $table->string('founded_year')->nullable();
            $table->string('years_of_service')->nullable();
            $table->string('founder')->nullable();
            $table->string('campus_area')->nullable();
            $table->string('founder_image_url')->nullable();
            $table->string('video_profile_url')->nullable();
            $table->string('founder_label_title')->nullable();
            $table->string('founder_label_description')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('abouts');
    }
};
