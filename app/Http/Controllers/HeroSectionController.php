<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreHeroSection;
use App\Http\Requests\UpdateHeroImage;
use App\Http\Requests\UpdateHeroLabelSection;
use App\Http\Requests\UpdateHeroSection;
use App\Models\HeroSection;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\ValidationException;

class HeroSectionController extends Controller
{
    public function index(Request $request)
    {
        $page = $request->query('page', 1);
        $limit = $request->query('limit', 10);

        $hero_sections = HeroSection::latest()->paginate($limit, page: $page);

        return inertia('dashboard/hero-sections/page', compact('hero_sections'));
    }

    public function store(StoreHeroSection $request)
    {
        $validated = $request->validated();

        HeroSection::create($validated);

        return back();
    }

    public function edit_image()
    {
        $hero_section = HeroSection::orderBy('id', 'desc')->first();

        return inertia('dashboard/hero-sections/edit-image/page', compact('hero_section'));
    }

    public function edit_label(Request $request)
    {
        $page = $request->query('page', 1);
        $limit = $request->query('limit', 10);

        $hero_sections = HeroSection::latest()->paginate($limit, page: $page);

        return inertia('dashboard/hero-sections/edit-label/page', compact('hero_sections'));
    }

    public function update_hero_image(UpdateHeroImage $request, int $heroSectionId)
    {
        $hero_section = HeroSection::find($heroSectionId);

        if (! $hero_section) {
            throw ValidationException::withMessages(['general' => 'Hero section not found']);
        }

        $validated = $request->validated();

        if ($request->hasFile('image')) {
            if ($hero_section->image_url) {
                if (Storage::disk('public')->exists($hero_section->image_url)) {
                    Storage::disk('public')->delete($hero_section->image_url);
                }
            }
            $validated['image_url'] = $validated['image']->store('hero-sections', 'public');
        } else {
            $validated['image_url'] = $hero_section->image_url;
        }

        $hero_section->update($validated);

        return back();
    }

    public function update(UpdateHeroSection $request, int $heroSectionId)
    {
        $hero_section = HeroSection::find($heroSectionId);

        if (! $hero_section) {
            throw ValidationException::withMessages(['general' => 'Hero section not found']);
        }

        $validated = $request->validated();

        $hero_section->update($validated);

        return back();
    }

    public function update_label(UpdateHeroLabelSection $request, int $heroSectionId)
    {
        $hero_section = HeroSection::find($heroSectionId);

        if (! $hero_section) {
            throw ValidationException::withMessages(['general' => 'Hero section not found']);
        }

        $validated = $request->validated();

        $hero_section->update($validated);

        return back();
    }

    public function destroy(int $heroSectionId)
    {
        $hero_section = HeroSection::find($heroSectionId);

        if (! $hero_section) {
            throw ValidationException::withMessages(['general' => 'Hero section not found']);
        }

        if ($hero_section->image_url) {
            if (Storage::disk('public')->exists($hero_section->image_url)) {
                Storage::disk('public')->delete($hero_section->image_url);
            }
        }

        $hero_section->delete();

        return back();
    }
}
