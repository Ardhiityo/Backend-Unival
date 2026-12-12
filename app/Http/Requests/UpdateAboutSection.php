<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateAboutSection extends FormRequest
{
    public function authorize(): bool
    {
        return auth()->user() != null;
    }

    public function rules(): array
    {
        return [
            'title' => ['required', 'min:1'],
            'description' => ['required', 'min:1'],
            'founder' => ['required', 'min:1'],
            'founded_year' => ['required', 'numeric', 'min:1'],
            'campus_area' => ['required', 'numeric', 'min:1'],
            'years_of_service' => ['required', 'numeric', 'min:1'],
        ];
    }
}
