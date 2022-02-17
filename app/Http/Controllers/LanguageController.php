<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Config;
use Illuminate\Support\Facades\Cookie;
use Illuminate\Support\Facades\Redirect;
use Illuminate\Support\Facades\Session;
use Inertia\Response;

class LanguageController extends Controller
{
    public function switchLang(Request $request)
    {



        if (array_key_exists($request->lang, Config::get('languages'))) {
            Session()->put('locale', $request->lang);

//            Cookie::queue( Cookie::make('locale', $request->lang, 20) );

        }else{
            return Response()->json(['success' => false, 'lang' => $request->lang]);

        }
        return Response()->json(['success' => true, 'lang' => $request->lang]);
    }
}
