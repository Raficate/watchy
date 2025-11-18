import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SeriesToWatchPage } from './series-to-watch.page';

describe('SeriesToWatchPage', () => {
  let component: SeriesToWatchPage;
  let fixture: ComponentFixture<SeriesToWatchPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(SeriesToWatchPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
