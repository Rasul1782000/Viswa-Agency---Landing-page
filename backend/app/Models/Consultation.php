<?php

namespace App\Models;

use MongoDB\Laravel\Eloquent\Model;

class Consultation extends Model
{
    protected $guarded = [];

    protected $table = 'consultations';

    protected function casts(): array
    {
        return [
            'preferred_date' => 'datetime',
            'created_at' => 'datetime',
        ];
    }
}
