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
        Schema::table('hero_sections', function (Blueprint $table) {
            $table->string('title_label_top_image')->nullable();
            $table->string('description_label_top_image')->nullable();
            $table->string('title_label_bottom_image')->nullable();
            $table->string('description_label_bottom_image')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('hero_sections', function (Blueprint $table) {
            $table->dropColumn('title_label_top_image');
            $table->dropColumn('description_label_top_image');
            $table->dropColumn('title_label_bottom_image');
            $table->dropColumn('description_label_bottom_image');
        });
    }
};
