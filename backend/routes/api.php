<?php

use App\Http\Controllers\ProductController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;


// Route::get('/hello', function () {
//     return response()->json([
//         'message' => 'Hello from Laravel API!',
//         'status' => 'success'
//     ]);
// });
//  Route::apiResource('products', ProductController::class);
 Route::get('/products', [ProductController::class, 'index']);
Route::get('/products/{id}', [ProductController::class, 'show']);
Route::post('/products', [ProductController::class, 'store']);
Route::put('/products/{id}', [ProductController::class, 'update']);
Route::delete('/products/{id}', [ProductController::class, 'destroy']);
