<?php

namespace App\Models;

use MongoDB\Laravel\Eloquent\Model;

class JournalEntry extends Model
{
    protected $guarded = [];

    protected function casts(): array
    {
        return [
            'published_at' => 'datetime',
            'tags' => 'array',
        ];
    }

    protected $table = 'journal_entries';
}
