import { Component, input } from '@angular/core';
import { IHousingLocation } from '../i-housing-location';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-housing-location',
    standalone: true,
    imports: [RouterLink],
    templateUrl: './housing-location.html',
    styleUrl: './housing-location.css',
})
export class HousingLocation {
    // instead of @Input --> Define the input as a signal
    // The 'required' ensures the parent MUST pass this data
    housingLocation = input.required<IHousingLocation>();
}



