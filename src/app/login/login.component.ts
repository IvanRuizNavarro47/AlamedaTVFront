import { Component, AfterViewInit, ElementRef, Renderer2 } from '@angular/core';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements AfterViewInit {

  constructor(private el: ElementRef, private renderer: Renderer2) {}



  ngAfterViewInit() {
    // Usar Angular Renderer en lugar de jQuery
    const toggleElement = this.el.nativeElement.querySelector('.toggle');
    const containerElement = this.el.nativeElement.querySelector('.container');

    this.renderer.listen(toggleElement, 'click', () => {
      this.renderer.addClass(containerElement, 'active');
    });


    const closeElement = this.el.nativeElement.querySelector('.close');
    this.renderer.listen(closeElement, 'click', () => {
      this.renderer.removeClass(containerElement, 'active');
    });
  }
}
