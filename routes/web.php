<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\CyberKidsController;

Route::get('/', [CyberKidsController::class, 'index'])->name('cyberkids.index');