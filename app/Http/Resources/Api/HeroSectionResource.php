<?php

namespace App\Http\Resources\Api;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Storage;

class HeroSectionResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'accreditation' => $this->accreditation,
            'total_industry_partner' => $this->total_industry_partner,
            'total_number_of_graduate' => $this->total_number_of_graduate,
            'image_url' => $this->image_url ? Storage::disk('public')->url($this->image_url) : null,
            'title' => $this->title,
            'label' => $this->label,
            'description' => $this->description,
            'title_label_top_image' => $this->title_label_top_image,
            'description_label_top_image' => $this->description_label_top_image,
            'title_label_bottom_image' => $this->title_label_bottom_image,
            'description_label_bottom_image' => $this->description_label_bottom_image,
        ];
    }
}
