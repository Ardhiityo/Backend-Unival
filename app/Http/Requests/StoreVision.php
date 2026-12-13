<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreVision extends FormRequest
{
    public function authorize(): bool
    {
        return auth()->user() != null;
    }

    public function rules(): array
    {
        return [
            'description' => ['required', 'min:1'],
            'sub_description' => ['required', 'min:1'],
        ];
    }
}
