import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MakerecipeComponent } from './makerecipe.component';

describe('MakerecipeComponent', () => {
  let component: MakerecipeComponent;
  let fixture: ComponentFixture<MakerecipeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MakerecipeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MakerecipeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
