import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdvantageFaq } from './advantage-faq';

describe('AdvantageFaq', () => {
  let component: AdvantageFaq;
  let fixture: ComponentFixture<AdvantageFaq>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdvantageFaq],
    }).compileComponents();

    fixture = TestBed.createComponent(AdvantageFaq);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
