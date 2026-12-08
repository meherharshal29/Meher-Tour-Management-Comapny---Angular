import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './common/navbar/navbar';
import { Footer } from './common/footer/footer';

@Component({
  imports: [RouterOutlet, NavbarComponent, Footer],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('MTMC');
}
