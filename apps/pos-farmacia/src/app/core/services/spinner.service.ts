import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class SpinnerService {
  readonly visible = signal(false);
  private requestCount = 0;

  show(): void {
    this.requestCount++;
    this.visible.set(true);
  }

  hide(): void {
    this.requestCount = Math.max(0, this.requestCount - 1);
    if (this.requestCount === 0) this.visible.set(false);
  }
}
