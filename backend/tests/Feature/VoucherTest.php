<?php

namespace Tests\Feature;

use App\Models\Voucher;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class VoucherTest extends TestCase
{
    use RefreshDatabase;

    /**
     * Test check endpoint returns exists false for new flight.
     */
    public function test_can_check_non_existent_voucher(): void
    {
        $response = $this->postJson('/api/check', [
            'flightNumber' => 'GA102',
            'date' => '2025-07-12'
        ]);

        $response->assertStatus(200)
                 ->assertJson([
                     'exists' => false
                 ]);
    }

    /**
     * Test generating a voucher successfully.
     */
    public function test_can_generate_voucher(): void
    {
        $response = $this->postJson('/api/generate', [
            'name' => 'Sarah',
            'id' => '98123',
            'flightNumber' => 'ID102',
            'date' => '2025-07-12',
            'aircraft' => 'Airbus 320'
        ]);

        $response->assertStatus(201) // Created status for resources
                 ->assertJsonStructure([
                     'success',
                     'seats'
                 ])
                 ->assertJson([
                     'success' => true
                 ]);

        $seats = $response->json('seats');
        $this->assertCount(3, $seats);
        $this->assertCount(3, array_unique($seats)); // Verify they are unique

        // Verify database persistence
        $this->assertDatabaseHas('vouchers', [
            'crew_name' => 'Sarah',
            'crew_id' => '98123',
            'flight_number' => 'ID102',
            'flight_date' => '2025-07-12',
            'aircraft_type' => 'Airbus 320',
            'seat1' => $seats[0],
            'seat2' => $seats[1],
            'seat3' => $seats[2],
        ]);
    }

    /**
     * Test duplicate voucher generation is blocked.
     */
    public function test_cannot_generate_duplicate_voucher(): void
    {
        // First generation
        $this->postJson('/api/generate', [
            'name' => 'Sarah',
            'id' => '98123',
            'flightNumber' => 'ID102',
            'date' => '2025-07-12',
            'aircraft' => 'Airbus 320'
        ])->assertStatus(201);

        // Check if exists
        $checkResponse = $this->postJson('/api/check', [
            'flightNumber' => 'ID102',
            'date' => '2025-07-12'
        ]);
        $checkResponse->assertStatus(200)
                      ->assertJson([
                          'exists' => true
                      ]);

        // Duplicate generation attempt
        $duplicateResponse = $this->postJson('/api/generate', [
            'name' => 'John',
            'id' => '11223',
            'flightNumber' => 'ID102',
            'date' => '2025-07-12',
            'aircraft' => 'Boeing 737 Max'
        ]);

        $duplicateResponse->assertStatus(422)
                           ->assertJson([
                               'message' => 'Vouchers have already been generated for this flight and date.'
                           ]);
    }

    /**
     * Test validation rules and custom error messages.
     */
    public function test_validation_errors(): void
    {
        $response = $this->postJson('/api/generate', [
            'name' => '',
            'id' => '',
            'flightNumber' => '',
            'date' => 'invalid-date',
            'aircraft' => 'Invalid Aircraft'
        ]);

        $response->assertStatus(422)
                 ->assertJsonValidationErrors([
                     'name',
                     'id',
                     'flightNumber',
                     'date',
                     'aircraft'
                 ]);

        // Verify custom error messages
        $errors = $response->json('errors');
        $this->assertEquals('Crew name is required.', $errors['name'][0]);
        $this->assertEquals('Crew ID is required.', $errors['id'][0]);
        $this->assertEquals('Flight number is required.', $errors['flightNumber'][0]);
        $this->assertEquals('Flight date must match the format YYYY-MM-DD.', $errors['date'][0]);
        $this->assertEquals('Selected aircraft type must be either ATR, Airbus 320, or Boeing 737 Max.', $errors['aircraft'][0]);
    }
}
