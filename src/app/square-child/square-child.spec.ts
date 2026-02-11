import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SquareChild } from './square-child';

describe('SquareChild', () => {
  let component: SquareChild;
  let fixture: ComponentFixture<SquareChild>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SquareChild]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SquareChild);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
