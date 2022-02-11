<?php


use Illuminate\Support\Facades\Config;

function translations($json)
{


    $langs = Config::get('languages');


    if (!file_exists($json)) {
        return [];
    }

    foreach ($langs as $key => $value) {
        $translations[$key] = json_decode(file_get_contents(lang_path($key . '.json'), true));
    }

//dd($translations);
    return $translations;
}


