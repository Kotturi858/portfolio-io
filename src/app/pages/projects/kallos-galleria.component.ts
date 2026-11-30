import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  template: `
    <article class="container py-5">
      <a routerLink="/projects">← All projects</a>
      <h1 class="mt-4">Kallos Galleria</h1>
      <p>A gallery for uploading, organizing, and browsing high-resolution photos.</p>
      <h2>Storing the collection</h2>
      <p>The application uses Angular and Node.js, with Amazon S3 for image storage.</p>
      <h2>Browsing the gallery</h2>
      <p>Large photos can slow down a gallery when every image loads at once. The Angular interface uses NgOptimizedImage and lazy loading so photos farther down the page can wait until the visitor scrolls closer.</p>
      <a class="btn btn-light" href="https://chitra-kala.vercel.app/">Open the gallery</a>
    </article>
  `,
  styles: ['article { max-width: 48rem; } h2 { margin-top: 2rem; }'],
})
export class KallosGalleriaComponent {}
