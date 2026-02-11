import { Component, signal, effect, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SquareChild } from '../square-child/square-child';
import { SquareService } from '../square-service';

@Component({
    selector: 'app-square',
    standalone: true,
    imports: [FormsModule, SquareChild],
    templateUrl: './square.html',
    styleUrl: './square.css',
})
export class Square {
    // num1 = signal(0);
    // num2 = signal(0);

    data = inject(SquareService);

    constructor() {
        effect(() => {
            console.log(`Current values: ${this.data.getNum1()} and ${this.data.getNum2()}`);
        });
    }


}
