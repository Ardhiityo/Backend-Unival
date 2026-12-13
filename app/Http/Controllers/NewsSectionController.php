<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreNewsSection;
use App\Http\Requests\UpdateNewsSection;
use App\Http\Requests\UpdateStatusNewsSection;
use App\Models\NewsSection;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class NewsSectionController extends Controller
{
    public function index(Request $request)
    {
        $page = $request->query('page', 1);
        $limit = $request->query('limit', 10);
        $search = $request->query('search', null);

        $news = NewsSection::select('id', 'title', 'date', 'is_public')
            ->orderBy('date', 'desc')
            ->when($search,
                fn (Builder $query) => $query->where('title', 'like', "%{$search}%")
            )
            ->paginate($limit, page: $page);

        return inertia('dashboard/news/page', compact('news'));
    }

    public function create()
    {
        return inertia('dashboard/news/create/page');
    }

    public function store(StoreNewsSection $request)
    {
        $validated = $request->validated();

        $slug = Str::slug($validated['title']);

        $slug_is_exists = NewsSection::where('slug', $slug)->exists();

        if ($slug_is_exists) {
            throw ValidationException::withMessages(['title' => 'The title has already been taken.']);
        }

        if ($request->hasFile('image')) {
            $validated['image_url'] = $validated['image']->store('news', 'public');
        }

        if (Auth::user()->role == 'user') {
            $validated['is_public'] = false;
        }

        NewsSection::create($validated);

        return back();
    }

    public function show(NewsSection $newsSection)
    {
        return inertia('dashboard/news/edit/page');
    }

    public function edit(int $newsId)
    {
        $news = NewsSection::find($newsId);

        return inertia('dashboard/news/edit/page', compact('news'));
    }

    public function update(UpdateNewsSection $request, int $newsId)
    {
        $news = NewsSection::find($newsId);

        if (! $news) {
            throw ValidationException::withMessages(['general' => 'News not found']);
        }

        $validated = $request->validated();

        $slug = Str::slug($validated['title']);

        $slug_is_exists = NewsSection::where('id', '!=', $news->id)->where('slug', $slug)->exists();

        if ($slug_is_exists) {
            throw ValidationException::withMessages(['title' => 'The title has already been taken.']);
        }

        if ($request->hasFile('image')) {
            if ($news->image_url) {
                if (Storage::disk('public')->exists($news->image_url)) {
                    Storage::disk('public')->delete($news->image_url);
                }
            }
            $validated['image_url'] = $validated['image']->store('news', 'public');
        } else {
            $validated['image_url'] = $news->image_url;
        }

        $news->update($validated);

        return back();
    }

    public function update_status(UpdateStatusNewsSection $request, int $newsId)
    {
        $news = NewsSection::find($newsId);

        if (! $news) {
            throw ValidationException::withMessages(['general' => 'News not found']);
        }

        $validated = $request->validated();

        $news->update($validated);

        return back();
    }

    public function destroy(int $newsId)
    {
        $news = NewsSection::find($newsId);

        if (! $news) {
            throw ValidationException::withMessages(['general' => 'News not found']);
        }

        if ($news->image_url) {
            if (Storage::disk('public')->exists($news->image_url)) {
                Storage::disk('public')->delete($news->image_url);
            }
        }

        $news->delete();

        return back();
    }
}
