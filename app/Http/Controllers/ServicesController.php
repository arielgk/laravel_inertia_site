<?php

namespace App\Http\Controllers;


use Inertia\Inertia;

class ServicesController extends Controller
{
    public function datascience(): \Inertia\Response
    {
        Inertia::setRootview('app');


        return Inertia::render('ServicesDataScience', [

        ]);
    }

    public function database(): \Inertia\Response
    {

        Inertia::setRootview('app');

        return Inertia::render('ServicesDatabase', [

        ]);
    }

    public function registry(): \Inertia\Response
    {
        Inertia::setRootview('app');

        return Inertia::render('ServicesRegistry', [

        ]);
    }

    public function revision(): \Inertia\Response
    {
        Inertia::setRootview('app');

        return Inertia::render('ServicesRevision', [

        ]);
    }

    public function meta(): \Inertia\Response
    {
        Inertia::setRootview('app');

        return Inertia::render('ServicesMeta', [

        ]);
    }

    public function generation(): \Inertia\Response
    {
        Inertia::setRootview('app');

        return Inertia::render('ServicesGeneration', [

        ]);
    }
    public function available(): \Inertia\Response
    {
        Inertia::setRootview('app');

        return Inertia::render('ServicesAvailable', [

        ]);
    }
    public function design(): \Inertia\Response
    {
        Inertia::setRootview('app');

        return Inertia::render('ServicesDesign', [

        ]);
    }
}
