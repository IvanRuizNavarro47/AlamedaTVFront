import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CanalService } from './canal.service';
import { ChangeDetectorRef } from '@angular/core';


@Component({
  selector: 'app-canal',
  templateUrl: './canal.component.html',
  styleUrls: ['./canal.component.scss'],
})
export class CanalComponent  implements OnInit {
  canalData: any;
  canalId: any;

  constructor(private route: ActivatedRoute, private cdr: ChangeDetectorRef, private canalService: CanalService) { }

  ngOnInit():void {
    this.canalId = this.route.snapshot.paramMap.get('id');
    console.log('ID recibido:', this.canalId);
    this.canalData = this.canalService.getCanalContent(this.canalId).subscribe(data => {
      this.canalData = data;
      console.log('Datos del canal:', this.canalData);
      this.cdr.detectChanges(); // Actualiza la vista
    })

};
}
