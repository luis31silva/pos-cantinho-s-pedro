<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Table;
use Illuminate\Http\Request;

class TableController extends Controller
{
    public function index()
    {
        $tables = Table::with('activeOrder.items.product')->get();

        return response()->json($tables);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'is_temporary' => 'sometimes|boolean',
        ]);

        $table = Table::create([
            'name' => $request->name,
            'is_temporary' => $request->boolean('is_temporary', false),
        ]);

        return response()->json($table, 201);
    }

    public function show(Table $table)
    {
        $table->load('activeOrder.items.product');

        return response()->json($table);
    }

    public function update(Request $request, Table $table)
    {
        $request->validate([
            'name' => 'sometimes|string|max:255',
            'status' => 'sometimes|in:free,occupied',
        ]);

        $table->update($request->only(['name', 'status']));

        return response()->json($table);
    }

    public function destroy(Table $table)
    {
        $table->delete();

        return response()->json(null, 204);
    }
}
