<?php

namespace Tests\Feature;

// use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ExampleTest extends TestCase
{
    /**
     * A basic test example.
     */
    public function test_the_application_returns_a_successful_response(): void
    {
        $response = $this->get('/');

        $response->assertOk()
            ->assertSee('Ruang untuk')
            ->assertSee('Struktur kepengurusan.')
            ->assertSee('Program kerja.')
            ->assertSee('Berita terbaru.')
            ->assertSee('Kanal aspirasi HMPSSI sedang disiapkan.');
    }

    public function test_the_admin_login_page_is_available(): void
    {
        $response = $this->get('/admin/login');

        $response->assertOk();
    }
}
