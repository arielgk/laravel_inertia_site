<?php

namespace App\Http\Controllers;


use App\Models\Publication;
use Inertia\Inertia;

class HomeController extends Controller
{
    public function index(): \Inertia\Response
    {

        Inertia::setRootview('app');

        return Inertia::render('Index', [
            "publications"=>Publication::all()
        ]);
    }
}
