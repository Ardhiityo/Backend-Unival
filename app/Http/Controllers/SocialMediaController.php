<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreSocialMedia;
use App\Http\Requests\UpdateSocialMedia;
use App\Models\SocialMedia;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

class SocialMediaController extends Controller
{
    public function index(Request $request)
    {
        $page = $request->query('page', 1);
        $limit = $request->query('limit', 10);

        $social_media = SocialMedia::latest()->paginate($limit, page: $page);

        return inertia('dashboard/social-media/page', compact('social_media'));
    }

    public function store(StoreSocialMedia $request)
    {
        $validated = $request->validated();

        SocialMedia::create($validated);

        return back();
    }

    public function update(UpdateSocialMedia $request, int $socialMediaId)
    {
        $social_media = SocialMedia::find($socialMediaId);

        if (! $social_media) {
            throw ValidationException::withMessages(['general' => 'Social Media not found']);
        }

        $validated = $request->validated();

        $social_media->update($validated);

        return back();
    }

    public function destroy(int $socialMediaId)
    {
        $social_media = SocialMedia::find($socialMediaId);

        if (! $social_media) {
            throw ValidationException::withMessages(['general' => 'Social Media not found']);
        }

        $social_media->delete();

        return back();
    }
}
