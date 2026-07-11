<?php

namespace App\Services;

use InvalidArgumentException;
use RuntimeException;

class SeatGeneratorService
{
    /**
     * Generate 3 unique random seat numbers based on the aircraft layout.
     *
     * @param string $aircraftType
     * @return array<string>
     * @throws InvalidArgumentException
     */
    public function generateSeats(string $aircraftType): array
    {
        $rows = 0;
        $seatsPerRow = [];

        switch ($aircraftType) {
            case 'ATR':
                $rows = 18;
                $seatsPerRow = ['A', 'C', 'D', 'F'];
                break;
            case 'Airbus 320':
            case 'Boeing 737 Max':
                $rows = 32;
                $seatsPerRow = ['A', 'B', 'C', 'D', 'E', 'F'];
                break;
            default:
                throw new InvalidArgumentException("Invalid aircraft type: {$aircraftType}");
        }

        // Generate all possible seat combinations
        $allSeats = [];
        for ($row = 1; $row <= $rows; $row++) {
            foreach ($seatsPerRow as $seatLetter) {
                $allSeats[] = "{$row}{$seatLetter}";
            }
        }

        // Pick 3 random unique seats
        if (count($allSeats) < 3) {
            throw new RuntimeException("Not enough seats available on this aircraft.");
        }

        // Shuffle and pick 3
        shuffle($allSeats);
        $selectedSeats = array_slice($allSeats, 0, 3);

        // Sort the seats for cleaner presentation (by row number, then by letter)
        usort($selectedSeats, function ($a, $b) {
            preg_match('/(\d+)([A-F])/', $a, $matchA);
            preg_match('/(\d+)([A-F])/', $b, $matchB);

            $rowA = (int) $matchA[1];
            $letterA = $matchA[2];
            $rowB = (int) $matchB[1];
            $letterB = $matchB[2];

            if ($rowA !== $rowB) {
                return $rowA <=> $rowB;
            }
            return $letterA <=> $letterB;
        });

        return $selectedSeats;
    }
}
