<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateAboutImage extends FormRequest
{
    public function authorize(): bool
    {
        return auth()->user() != null;
    }

    public function rules(): array
    {
        return [
            'video_profile_url' => ['required', 'url'],
            'founder_image_url' => ['nullable', 'image', 'max:1080'],
        ];
    }
}
