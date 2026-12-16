<?php

namespace App\Http\Resources\Api;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Storage;

class AboutResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'title' => $this->title,
            'description' => $this->description,
            'founded_year' => $this->founded_year,
            'years_of_service' => number_format(now()->year - $this->years_of_service, 0, ',', '.'),
            'founder' => $this->founder,
            'campus_area' => number_format($this->campus_area, 0, ',', '.'),
            'video_profile_url' => $this->video_profile_url,
            'founder_label_title' => $this->founder_label_title,
            'founder_label_description' => $this->founder_label_description,
            'founder_image_url' => $this->founder_image_url ? Storage::disk('public')->url($this->founder_image_url) : null,
        ];
    }
}
