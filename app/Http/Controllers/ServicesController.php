<?php

namespace App\Http\Controllers;


use Inertia\Inertia;

class ServicesController extends Controller
{
    public function datascience(): \Inertia\Response
    {
        return Inertia::render('ServicesDataScience', [

        ]);
    }

    public function database(): \Inertia\Response
    {
        return Inertia::render('ServicesDatabase', [

        ]);
    }

    public function registry(): \Inertia\Response
    {
        return Inertia::render('ServicesRegistry', [

        ]);
    }

    public function revision(): \Inertia\Response
    {
        return Inertia::render('ServicesRevision', [

        ]);
    }

    public function meta(): \Inertia\Response
    {
        return Inertia::render('ServicesMeta', [

        ]);
    }

    public function design(): \Inertia\Response
    {
        return Inertia::render('ServicesDesign', [

        ]);
    }

}
