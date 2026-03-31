import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from '../common/header/header.component';
import { SidebarOneComponent } from '../common/sidebar-one/sidebar-one.component';
import { FooterComponent } from '../common/footer/footer.component';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'pos-layout',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, SidebarOneComponent, FooterComponent],
  templateUrl: './layout.component.html',
})
export class LayoutComponent {
  private readonly auth = inject(AuthService);
}