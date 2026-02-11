import { Component, inject, input, signal, computed } from '@angular/core'; // 1. Added signal importsimport { ActivatedRoute } from '@angular/router';
import { HousingService } from '../housing-service';
import { IHousingLocation } from '../i-housing-location';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
    selector: 'app-details',
    standalone: true,
    imports: [ReactiveFormsModule],
    templateUrl: './details.html',
    styleUrl: './details.css',
})
export class Details {
    private housingService = inject(HousingService);
    // Route 'id' is automatically bound to this input signal
    id = input.required<string>();

    // Transform the ID into the actual data using a computed signal
    housingLocation = computed(() =>
        this.housingService.getHousingLocationById(Number(this.id()))
    );

    applyForm = new FormGroup({
        firstName: new FormControl(''),
        lastName: new FormControl(''),
        email: new FormControl('')
    });

    submitApplication() {
        this.housingService.submitApplication(
            this.applyForm.value.firstName ?? '',
            this.applyForm.value.lastName ?? '',
            this.applyForm.value.email ?? ''
        );
    }
}
