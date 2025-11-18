import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MoviesToWatchPage } from './movies-to-watch.page';

describe('MoviesToWatchPage', () => {
  let component: MoviesToWatchPage;
  let fixture: ComponentFixture<MoviesToWatchPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(MoviesToWatchPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
