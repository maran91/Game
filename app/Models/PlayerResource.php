<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PlayerResource extends Model
{
    protected $fillable = ['user_id', 'gold', 'land', 'stone', 'wood', 'iron', 'population'];
    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
