<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateAboutLabelSection extends FormRequest
{
    public function authorize(): bool
    {
        return auth()->user() != null;
    }

    public function rules(): array
    {
        return [
            'founder_label_title' => ['required', 'min:1'],
            'founder_label_description' => ['required', 'min:1'],
        ];
    }
}
