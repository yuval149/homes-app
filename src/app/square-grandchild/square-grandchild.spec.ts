import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SquareGrandchild } from './square-grandchild';

describe('SquareGrandchild', () => {
  let component: SquareGrandchild;
  let fixture: ComponentFixture<SquareGrandchild>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SquareGrandchild]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SquareGrandchild);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
