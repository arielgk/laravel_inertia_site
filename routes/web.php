<?php

use App\Http\Controllers\HomeController;
use App\Http\Controllers\PublicationsController;
use App\Http\Controllers\ServicesController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/
Route::group(['middleware' => 'web'], function () {
    Route::get('/', [HomeController::class, 'index']);
    Route::get('/services-data-science', [ServicesController::class, 'datascience']);
    Route::get('/services-registry-program-design', [ServicesController::class, 'registry']);
    Route::get('/services-observational-protocols-design', [ServicesController::class, 'design']);
    Route::get('/services-systematic-reviews', [ServicesController::class, 'revision']);
    Route::get('/services-meta-analysis', [ServicesController::class, 'meta']);
    Route::get('/services-database', [ServicesController::class, 'database']);
    Route::get('/services-available', [ServicesController::class, 'available']);
    Route::get('/services-generation', [ServicesController::class, 'generation']);
});
//Route::get('/dashboard', function () {
//    return Inertia::render('Publications/Index');
//})->middleware(['auth', 'verified'])->name('dashboard');

Route::get('/dashboard')->name('dashboard')->uses([PublicationsController::class, 'index'])->middleware( 'auth');
Route::get('/publications')->name('publications')->uses([PublicationsController::class, 'index'])->middleware( 'auth');
Route::get('publications/create')->name('publications.create')->uses([PublicationsController::class, 'create'])->middleware('auth');
Route::post('publications')->name('publications.store')->uses([PublicationsController::class, 'store'])->middleware('auth');
Route::get('publications/{publication}/edit')->name('publications.edit')->uses([PublicationsController::class, 'edit'])->middleware('auth');
Route::put('publications/{publication}')->name('publications.update')->uses([PublicationsController::class, 'update'])->middleware('auth');
Route::delete('publications/{publication}')->name('publications.destroy')->uses([PublicationsController::class, 'destroy'])->middleware('auth');

Route::group(['middleware' => 'web'], function () {
    Route::post('lang', ['App\Http\Controllers\LanguageController', 'switchLang'])->name('lang.switch');
});
require __DIR__ . '/auth.php';
Route::get('/updateapp', function()
{
    \Artisan::call('dump-autoload');
    echo 'dump-autoload complete';
});
