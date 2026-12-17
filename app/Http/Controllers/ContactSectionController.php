<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreContact;
use App\Http\Requests\UpdateContact;
use App\Models\Contact;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

class ContactSectionController extends Controller
{
    public function index(Request $request)
    {
        $page = $request->query('page', 1);
        $limit = $request->query('limit', 10);

        $contacts = Contact::latest()->paginate($limit, page: $page);

        return inertia('dashboard/contacts/page', compact('contacts'));
    }

    public function store(StoreContact $request)
    {
        $validated = $request->validated();

        Contact::create($validated);

        return back();
    }

    public function update(UpdateContact $request, int $contactId)
    {
        $contact = Contact::find($contactId);

        if (! $contact) {
            throw ValidationException::withMessages(['general' => 'Contact not found']);
        }

        $validated = $request->validated();

        $contact->update($validated);

        return back();
    }

    public function destroy(int $contactId)
    {
        $contact = Contact::find($contactId);

        if (! $contact) {
            throw ValidationException::withMessages(['general' => 'Contact not found']);
        }

        $contact->delete();

        return back();
    }
}
