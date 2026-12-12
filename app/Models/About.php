<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class About extends Model
{
    protected $fillable = [
        'title',
        'description',
        'founded_year',
        'founder',
        'years_of_service',
        'campus_area',
        'founder_image_url',
        'video_profile_url',
        'founder_label_title',
        'founder_label_description',
    ];
}
