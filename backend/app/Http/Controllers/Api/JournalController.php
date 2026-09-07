<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\JournalEntry;
use Illuminate\Http\JsonResponse;

class JournalController extends Controller
{
    public function index(): JsonResponse
    {
        $entries = JournalEntry::all();
        return response()->json($entries);
    }

    public function show(string $id): JsonResponse
    {
        $entry = JournalEntry::findOrFail($id);
        return response()->json($entry);
    }
}
