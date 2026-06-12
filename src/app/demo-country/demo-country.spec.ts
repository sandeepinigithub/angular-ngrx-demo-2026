import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DemoCountry } from './demo-country';

describe('DemoCountry', () => {
  let component: DemoCountry;
  let fixture: ComponentFixture<DemoCountry>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DemoCountry],
    }).compileComponents();

    fixture = TestBed.createComponent(DemoCountry);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
