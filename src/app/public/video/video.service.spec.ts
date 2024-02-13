import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { VideoService } from './video.service';

describe('HomePage', () => {
  let component: VideoService;
  let fixture: ComponentFixture<VideoService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [VideoService],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(VideoService);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
