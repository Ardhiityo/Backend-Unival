<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreAboutSection;
use App\Http\Requests\UpdateAboutImage;
use App\Http\Requests\UpdateAboutLabelSection;
use App\Http\Requests\UpdateAboutSection;
use App\Models\About;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\ValidationException;

class AboutController extends Controller
{
    public function index(Request $request)
    {
        $page = $request->query('page', 1);
        $limit = $request->query('limit', 10);

        $about_sections = About::latest()->paginate($limit, page: $page);

        return inertia('dashboard/about-sections/page', compact('about_sections'));
    }

    public function create()
    {
        return inertia('dashboard/about-sections/create/page');
    }

    public function store(StoreAboutSection $request)
    {
        $validated = $request->validated();

        About::create($validated);

        return back();
    }

    public function update(UpdateAboutSection $request, int $aboutId)
    {
        $about = About::find($aboutId);

        if (! $about) {
            throw ValidationException::withMessages(['general' => 'About section not found']);
        }

        $validated = $request->validated();

        $about->update($validated);

        return back();
    }

    public function update_about_label(UpdateAboutLabelSection $request, int $aboutId)
    {
        $about = About::find($aboutId);

        if (! $about) {
            throw ValidationException::withMessages(['general' => 'About section not found']);
        }

        $validated = $request->validated();

        $about->update($validated);

        return back();
    }

    public function destroy(int $aboutId)
    {
        $about = About::find($aboutId);

        if (! $about) {
            throw ValidationException::withMessages(['general' => 'About not found']);
        }

        if ($about->founder_image_url) {
            if (Storage::disk('public')->exists($about->founder_image_url)) {
                Storage::disk('public')->delete($about->founder_image_url);
            }
        }

        $about->delete();

        return back();
    }

    public function edit(int $aboutId)
    {
        $about = About::find($aboutId);

        return inertia('dashboard/about-sections/edit-about/page', compact('about'));
    }

    public function edit_image()
    {
        $about = About::orderBy('id', 'desc')->first();

        return inertia('dashboard/about-sections/edit-image/page', compact('about'));
    }

    public function update_about_image(UpdateAboutImage $request, int $aboutId)
    {
        $about = About::find($aboutId);

        if (! $about) {
            throw ValidationException::withMessages(['general' => 'About section not found']);
        }

        $validated = $request->validated();

        if ($request->hasFile('founder_image_url')) {
            if ($about->founder_image_url) {
                if (Storage::disk('public')->exists($about->founder_image_url)) {
                    Storage::disk('public')->delete($about->founder_image_url);
                }
            }
            $validated['founder_image_url'] = $validated['founder_image_url']->store('about-sections', 'public');
        } else {
            $validated['founder_image_url'] = $about->founder_image_url;
        }

        $about->update($validated);

        return back();
    }

    public function edit_label(Request $request)
    {
        $page = $request->query('page', 1);
        $limit = $request->query('limit', 10);

        $about_sections = About::latest()->paginate($limit, page: $page);

        return inertia('dashboard/about-sections/edit-label/page', compact('about_sections'));
    }
}
