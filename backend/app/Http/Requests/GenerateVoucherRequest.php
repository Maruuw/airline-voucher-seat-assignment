<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class GenerateVoucherRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'name' => 'required|string',
            'id' => 'required|string',
            'flightNumber' => 'required|string',
            'date' => 'required|date_format:Y-m-d',
            'aircraft' => 'required|in:ATR,Airbus 320,Boeing 737 Max',
        ];
    }

    /**
     * Get custom messages for validator errors.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'name.required' => 'Crew name is required.',
            'name.string' => 'Crew name must be a text string.',
            'id.required' => 'Crew ID is required.',
            'id.string' => 'Crew ID must be a text string.',
            'flightNumber.required' => 'Flight number is required.',
            'flightNumber.string' => 'Flight number must be a text string.',
            'date.required' => 'Flight date is required.',
            'date.date_format' => 'Flight date must match the format YYYY-MM-DD.',
            'aircraft.required' => 'Aircraft type is required.',
            'aircraft.in' => 'Selected aircraft type must be either ATR, Airbus 320, or Boeing 737 Max.',
        ];
    }
}
