<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreMission;
use App\Http\Requests\UpdateMission;
use App\Models\Mission;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

class MissionController extends Controller
{
    public function index(Request $request)
    {
        $page = $request->query('page', 1);
        $limit = $request->query('limit', 10);

        $missions = Mission::orderBy('sort_order', 'asc')->paginate($limit, page: $page);

        return inertia('dashboard/missions/page', compact('missions'));
    }

    public function store(StoreMission $request)
    {
        $validated = $request->validated();

        Mission::create($validated);

        return back();
    }

    public function update(UpdateMission $request, int $missionId)
    {
        $mission = Mission::find($missionId);

        if (! $mission) {
            throw ValidationException::withMessages(['general' => 'Mission not found']);
        }

        $validated = $request->validated();

        $mission->update($validated);

        return back();
    }

    public function destroy(int $missionId)
    {
        $mission = Mission::find($missionId);

        if (! $mission) {
            throw ValidationException::withMessages(['general' => 'Mission not found']);
        }

        $mission->delete();

        return back();
    }
}
