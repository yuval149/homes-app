import { Injectable, signal, computed } from '@angular/core';

@Injectable({
    providedIn: 'root',
})
export class SquareService {
    private num1 = signal<number>(0);
    private num2 = signal<number>(0);

    private sum = computed(() => Number(this.num1()) + Number(this.num2()));

    getNum1(): number { return this.num1(); }
    getNum2(): number { return this.num2(); }
    setNum1(num: number): void { this.num1.set(num); }
    setNum2(num: number): void { this.num2.set(num); }
    getSum(): number { return this.sum(); }


    resetNums() {
        this.num1.set(0);
        this.num2.set(0);
    }


}
