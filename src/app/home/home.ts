import { Component, inject } from '@angular/core';
import { HousingLocation } from '../housing-location/housing-location';
import { IHousingLocation } from '../i-housing-location';
import { HousingService } from '../housing-service';

@Component({
    selector: 'app-home',
    standalone: true, // Ensure standalone is true if using 'imports'
    imports: [HousingLocation],
    templateUrl: './home.html',
    styleUrl: './home.css',
})
export class Home {
    housingLocationList: IHousingLocation[] = [];
    filteredLocationList: IHousingLocation[] = [];

    private housingService: HousingService = inject(HousingService);

    constructor() {
        this.housingLocationList = this.housingService.getAllHousingLocations();
        this.filteredLocationList = this.housingLocationList;

    }

    filterResults(text: string) {
        if (!text) {
            this.filteredLocationList = this.housingLocationList;
            return;
        }

        this.filteredLocationList = this.housingLocationList.filter(
            housingLocation => housingLocation?.city.toLowerCase().includes(text.toLowerCase())
        );
    }
}