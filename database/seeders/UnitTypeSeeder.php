<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class UnitTypeSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $now = now();

        $units = [
            [
                'code' => 'riot_breacher',
                'name' => 'Riot Breacher',
                'category' => 'frontline',
                'base_hp' => 200,
                'base_attack' => 50,
                'base_defense' => 100,

            ],
            [
                'code' => 'marksman',
                'name' => 'Marksman',
                'category' => 'rare',
                'base_hp' => 100,
                'base_attack' => 400,
                'base_defense' => 100,

            ],
            [
                'code' => 'polearm_ranger:',
                'name' => 'Polearm Ranger:',
                'category' => 'frontline',
                'base_hp' => 100,
                'base_attack' => 200,
                'base_defense' => 20,

            ],
            [
                'code' => 'crossbowman',
                'name' => 'Crossbowman',
                'category' => 'support',
                'base_hp' => 100,
                'base_attack' => 200,
                'base_defense' => 10,

            ],
            [
                'code' => 'combat_engineer',
                'name' => 'Combat Engineer',
                'category' => 'support',
                'base_hp' => 100,
                'base_attack' => 50,
                'base_defense' => 10,

            ],
        ];

    }
}
