<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateVision extends FormRequest
{
    public function authorize(): bool
    {
        return auth()->user() != null;
    }

    public function rules(): array
    {
        return [
            'sub_description' => ['required', 'min:1'],
            'description' => ['required', 'min:1'],
        ];
    }
}
