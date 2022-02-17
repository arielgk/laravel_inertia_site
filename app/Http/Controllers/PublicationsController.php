<?php

namespace App\Http\Controllers;

use App\Http\Requests\PublicationStoreRequest;
use App\Http\Requests\PublicationUpdateRequest;
use App\Http\Resources\PublicationCollection;
use App\Http\Resources\PublicationResource;
use App\Models\Publication;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Redirect;
use Illuminate\Support\Facades\Request;
use Inertia\Inertia;

class PublicationsController extends Controller
{
    public function index()
    {
        Inertia::setRootview('dashboard');

//        dd(123);
        return Inertia::render('Publications/Index', [
            'publications' => new PublicationCollection(
                Publication::all()
            ),
        ]);
    }

    public function create()
    {
        Inertia::setRootview('dashboard');

        return Inertia::render('Publications/Create', [

        ]);
    }

    public function store(PublicationStoreRequest $request)
    {

        Publication::create(
            $request->all()
        );

        return Redirect::route('publications')->with('success', 'Publication created.');
    }

    public function edit(Publication $publication)
    {
        Inertia::setRootview('dashboard');

        return Inertia::render('Publications/Edit', [
            'publication' => new PublicationResource($publication),

        ]);
    }

    public function update(Publication $publication, PublicationUpdateRequest $request)
    {
        $publication->update(
            $request->all()
        );

        return Redirect::back()->with('success', 'Publication updated.');
    }

    public function destroy(Publication $publication)
    {
        $publication->delete();

        return Redirect::to('/publications')->with('success', 'Publication deleted.');
    }

//    public function restore(Publication $publication)
//    {
//        $publication->restore();
//
//        return Redirect::back()->with('success', 'Publication restored.');
//    }
}
