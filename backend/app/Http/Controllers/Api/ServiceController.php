<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Service;
use Illuminate\Http\JsonResponse;

class ServiceController extends Controller
{
    public function index(): JsonResponse
    {
        $services = Service::all();
        return response()->json($services);
    }

    public function show(string $id): JsonResponse
    {
        $service = Service::findOrFail($id);
        return response()->json($service);
    }

    public function featured(): JsonResponse
    {
        $services = Service::where('featured', true)->get();
        return response()->json($services);
    }
}
