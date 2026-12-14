<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Mission;
use App\Models\Vision;

class VisionMissionController extends Controller
{
    public function index()
    {
        $vision = Vision::first();
        $missions = Mission::orderBy('sort_order', 'asc')->take(6)->get();

        return response()->json([
            'data' => [
                'vision' => $vision,
                'missions' => $missions,
            ],
        ]);
    }
}
