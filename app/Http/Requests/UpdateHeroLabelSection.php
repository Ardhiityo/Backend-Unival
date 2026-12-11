<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class UpdateHeroLabelSection extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return auth()->user() != null;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'title_label_top_image' => ['required', 'min:1'],
            'description_label_top_image' => ['required', 'min:1'],
            'title_label_bottom_image' => ['required', 'min:1'],
            'description_label_bottom_image' => ['required', 'min:1'],
        ];
    }
}
