<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class PlayerResourceControllerTest extends TestCase
{
    use RefreshDatabase;

    public function test_dashboard_receives_the_authenticated_players_resources(): void
    {
        $user = User::factory()->create();
        $user->resources()->create([
            'gold' => 120,
            'land' => 4,
            'stone' => 15,
            'wood' => 30,
            'iron' => 8,
        ]);

        $this->actingAs($user)
            ->get(route('dashboard'))
            ->assertInertia(fn (Assert $page) => $page
                ->component('Dashboard')
                ->where('resources', [
                    'gold' => 120,
                    'land' => 4,
                    'stone' => 15,
                    'wood' => 30,
                    'iron' => 8,
                ]));
    }

    public function test_dashboard_receives_null_when_the_player_has_no_resource_record(): void
    {
        $user = User::factory()->create();

        $this->actingAs($user)
            ->get(route('dashboard'))
            ->assertInertia(fn (Assert $page) => $page
                ->component('Dashboard')
                ->where('resources', null));
    }

    public function test_dashboard_redirects_guests_to_login(): void
    {
        $this->get(route('dashboard'))
            ->assertRedirect(route('login'));
    }
}
