import { Component, model, computed, input, output, inject } from '@angular/core';
import { SquareService } from '../square-service';

@Component({
    selector: 'app-square-grandchild',
    standalone: true,
    imports: [],
    templateUrl: './square-grandchild.html',
    styleUrl: './square-grandchild.css',
})
export class SquareGrandchild {
    // val1 = input<number>(0);
    // val2 = input<number>(0);

    //sum = computed(() => this.val1() + this.val2());

    data = inject(SquareService);

    //eventTriggered = output<string>();

    reset() {
        //this.eventTriggered.emit("reset");
        this.data.resetNums();
    }
}
