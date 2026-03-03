import {
    Directive,
    ElementRef,
    Input,
    OnChanges,
    SimpleChanges,
    inject,
} from '@angular/core';

@Directive({
  selector: '[appCountUp]',
  standalone: true,
})
export class CountUpDirective implements OnChanges {
  @Input('appCountUp') targetValue: string = '';
  @Input() shouldCount: boolean = false;

  private el = inject(ElementRef);
  private hasCounted = false;

  ngOnChanges(changes: SimpleChanges): void {
    if (
      (changes['shouldCount'] && this.shouldCount && !this.hasCounted) ||
      (changes['targetValue'] && this.shouldCount)
    ) {
      this.animateCount();
    }
  }

  private animateCount() {
    const targetMatch = this.targetValue.match(/\d+/);
    if (!targetMatch) {
      this.el.nativeElement.innerText = this.targetValue;
      return;
    }

    const targetNum = parseInt(targetMatch[0], 10);
    const duration = 1500; // Animation duration in milliseconds
    const frameRate = 1000 / 60; // Assuming 60fps
    const totalFrames = Math.round(duration / frameRate);
    
    let currentFrame = 0;
    this.hasCounted = true;

    const easeOutQuart = (x: number): number => {
      return 1 - Math.pow(1 - x, 4);
    };

    const counter = setInterval(() => {
      currentFrame++;
      const progress = easeOutQuart(currentFrame / totalFrames);
      const currentVal = Math.round(targetNum * progress);

      // Reconstruct string to preserve non-numeric characters (like currency symbols if added later)
      const displayString = this.targetValue.replace(/\d+/, currentVal.toString());
      this.el.nativeElement.innerText = displayString;

      if (currentFrame === totalFrames) {
        clearInterval(counter);
        this.el.nativeElement.innerText = this.targetValue; // Ensure final exact value
      }
    }, frameRate);
  }
}
