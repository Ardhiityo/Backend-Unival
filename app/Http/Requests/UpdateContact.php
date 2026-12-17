<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateContact extends FormRequest
{
    public function authorize(): bool
    {
        return auth()->user() != null;
    }

    public function rules(): array
    {
        return [
            'email' => ['required', 'min:1', 'email:dns'],
            'phone' => ['required', 'min:1'],
            'address' => ['required', 'min:1'],
        ];
    }
}
