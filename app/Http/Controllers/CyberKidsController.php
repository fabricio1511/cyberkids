<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class CyberKidsController extends Controller
{
    public function index()
    {
        return view('cyberkids.index');
    }
}