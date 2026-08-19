<?php

use Illuminate\Support\Facades\Route;

// Serve a SPA React para qualquer rota que não seja /api
Route::get('/{any}', function () {
    $indexPath = public_path('index.html');

    if (!file_exists($indexPath)) {
        return response()->json([
            'message' => 'Frontend não encontrado. Faz build do frontend primeiro.',
        ], 404);
    }

    return response()->file($indexPath);
})->where('any', '^(?!api).*$');
