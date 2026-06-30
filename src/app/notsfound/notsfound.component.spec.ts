import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NotsfoundComponent } from './notsfound.component';

describe('NotsfoundComponent', () => {
  let component: NotsfoundComponent;
  let fixture: ComponentFixture<NotsfoundComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NotsfoundComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NotsfoundComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
