<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreVision;
use App\Http\Requests\UpdateVision;
use App\Models\Vision;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

class VisionController extends Controller
{
    public function index(Request $request)
    {
        $page = $request->query('page', 1);
        $limit = $request->query('limit', 10);

        $visions = Vision::paginate($limit, page: $page);

        return inertia('dashboard/vision/page', compact('visions'));
    }

    public function create()
    {
        return inertia('dashboard/vision/create/page');
    }

    public function store(StoreVision $request)
    {
        $validated = $request->validated();

        Vision::create($validated);

        return back();
    }

    public function edit(int $visionId)
    {
        $vision = Vision::find($visionId);

        return inertia('dashboard/vision/edit/page', compact('vision'));
    }

    public function update(UpdateVision $request, int $visionId)
    {
        $vision = Vision::find($visionId);

        if (! $vision) {
            throw ValidationException::withMessages(['general' => 'Vision not found']);
        }

        $validated = $request->validated();

        $vision->update($validated);

        return back();
    }

    public function destroy(int $visionId)
    {
        $vision = Vision::find($visionId);

        if (! $vision) {
            throw ValidationException::withMessages(['general' => 'Vision not found']);
        }

        $vision->delete();

        return back();
    }
}
