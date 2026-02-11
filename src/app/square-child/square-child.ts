import { Component, input, output, inject } from '@angular/core';
import { SquareGrandchild } from '../square-grandchild/square-grandchild';
import { SquareService } from '../square-service';

@Component({
    selector: 'app-square-child',
    standalone: true,
    imports: [SquareGrandchild],
    templateUrl: './square-child.html',
    styleUrl: './square-child.css',
})
export class SquareChild {
    // numA = input<number>(0);
    // numB = input<number>(0);

    data = inject(SquareService);

    //sendTheEvent = output<string>();

    // numAChange = output<number>();
    // numBChange = output<number>();

    // onInputA(val: number) {
    //     this.numAChange.emit(val);
    // }
    // onInputB(val: number) {
    //     this.numBChange.emit(val);
    // }


}
