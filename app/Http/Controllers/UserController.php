<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreUserRequest;
use App\Http\Requests\UpdateUserRequest;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class UserController extends Controller
{
    public function check_authentication()
    {
        if (Auth::check()) {
            return redirect('/dashboard');
        } else {
            return redirect('/login');
        }
    }

    public function index(Request $request)
    {
        $page = $request->query('page', 1);
        $limit = $request->query('limit', 10);

        $users = User::select('id', 'name', 'email', 'role')
            ->where('id', '!=', Auth::user()->id)
            ->latest()
            ->paginate($limit, page: $page);

        return inertia('dashboard/users/page', compact('users'));
    }

    public function store(StoreUserRequest $request)
    {
        $validated = $request->validated();

        User::create($validated);

        return back();
    }

    public function update(UpdateUserRequest $request, int $userId)
    {
        $user = User::find($userId);

        if (!$user) {
            throw ValidationException::withMessages(['general' => 'User not found']);
        }

        $validated = $request->validated();

        if (!empty($validated['password'])) {
            $validated['password'] = Hash::make($validated['password']);
        } else {
            $validated['password'] = $user->password;
        }

        $user->update($validated);

        return back();
    }

    public function destroy(int $userId)
    {
        $user = User::find($userId);

        if (!$user) {
            throw ValidationException::withMessages(['general' => 'User not found']);
        }

        $user->delete();

        return back();
    }
}
