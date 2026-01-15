import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchLanding } from './search-landing';

describe('SearchLanding', () => {
  let component: SearchLanding;
  let fixture: ComponentFixture<SearchLanding>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchLanding]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SearchLanding);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
