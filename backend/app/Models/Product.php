<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    use HasFactory;

    // ✅ এখানে mass assignable fields declare করা
    protected $fillable = ['name', 'price', 'description'];
    protected $table = 'products';
}
