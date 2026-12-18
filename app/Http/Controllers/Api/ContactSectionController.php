<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\Api\ContactSectionResource;
use App\Models\Contact;

class ContactSectionController extends Controller
{
    public function index()
    {
        $contact = Contact::first();

        return new ContactSectionResource($contact);
    }
}
