import { RouterLink } from '@angular/router';
import { SlicePipe } from '@angular/common';
import { Component, Inject, ChangeDetectionStrategy } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule, MatDialogRef } from '@angular/material/dialog';

// Dialog component for displaying full project description
@Component({
  selector: 'project-description-dialog',
  template: `
    <h2 mat-dialog-title>{{ data.title }}</h2>
    <mat-dialog-content>
      <p>{{ data.description }}</p>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>Close</button>
    </mat-dialog-actions>
  `,
  imports: [MatDialogModule, MatButtonModule],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true
})
export class ProjectDescriptionDialog {
  constructor(
    public dialogRef: MatDialogRef<ProjectDescriptionDialog>,
    @Inject(MAT_DIALOG_DATA) public data: {title: string, description: string}
  ) {}
}

@Component({
  selector: 'app-projects',
  imports: [MatButtonModule, MatDialogModule, SlicePipe, RouterLink],
  templateUrl: './projects.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './projects.component.scss',
})
export class ProjectsComponent {
  projects = [
    {
      name: 'Portfolio',
      displayPic: 'portfolio-hommie.jpeg',
      initials: 'BK',
      cover: 'linear-gradient(135deg, #32205f, #9c57d8)',
      redirectionUrl: 'https://kotturi.netlify.app/',
      description: 'A portfolio of my full-stack experience, selected projects, and ways to get in touch.',
      tags: ['Angular', 'Bootstrap', 'Angular Material', 'Animations'],
      isFlipped: false,
    },
    {
      name: 'Quizzie',
      displayPic: '',
      initials: 'Q',
      cover: 'linear-gradient(135deg, #162447, #5b4b9a)',
      redirectionUrl: '',
      description: 'A programming quiz platform built with Angular, Spring Boot, and PostgreSQL.',
      tags: ['Angular', 'PrimeNG', 'RxJS', 'Spring Boot', 'PostgreSQL'],
      isFlipped: false,
    },
    {
      name: 'Kallos Galleria',
      displayPic: '',
      initials: 'KG',
      cover: 'linear-gradient(135deg, #164a50, #47a99b)',
      redirectionUrl: 'https://chitra-kala.vercel.app/',
      description: 'An image gallery with AWS S3 storage, high-resolution uploads, and optimized image loading.',
      tags: ['Angular', 'Node.js', 'AWS S3', 'NgOptimizedImage'],
      isFlipped: false,
    },
    {
      name: 'Kotturi Toaster',
      displayPic: 'toaster-home.png',
      initials: 'KT',
      cover: 'linear-gradient(135deg, #612b3f, #d76180)',
      redirectionUrl: 'https://kotturi-toaster-demo.vercel.app/',
      description: 'An Angular toast library with configurable placement, duration, sticky alerts, and animations.',
      tags: ['Angular', 'npm', 'TypeScript'],
      isFlipped: false,
    },
    {
      name: 'Single Page To-do',
      displayPic: 'todo-image.png',
      initials: 'TD',
      cover: 'linear-gradient(135deg, #1d4065, #4288ad)',
      redirectionUrl: 'https://single-page-todo.vercel.app/',
      description: 'An Angular and Firebase task manager with sign-in, priorities, filtering, and search.',
      tags: ['Angular', 'Firebase', 'TypeScript', 'Material'],
      isFlipped: false,
    },
    {
      name: 'Form Builder',
      displayPic: '',
      initials: 'FB',
      cover: 'linear-gradient(135deg, #633c18, #c88842)',
      redirectionUrl: 'https://form-builder.vercel.app/',
      description: 'A form-building app made with Angular, TypeScript, and Angular Material.',
      tags: ['Angular', 'TypeScript', 'Material'],
      isFlipped: false,
    },
  ];

  constructor(private dialog: MatDialog) {}

  showFullDescription(project: any) {
    // Create a simple dialog to show the full description
    this.dialog.open(ProjectDescriptionDialog, {
      width: '500px',
      data: {
        title: project.name,
        description: project.description
      }
    });
  }

  toggleCardFlip(event: MouseEvent) {
    // Find the project card element
    const projectCard = (event.currentTarget as HTMLElement);
    
    // Find the project associated with this card
    const projectName = projectCard.querySelector('.project-title h3')?.textContent?.trim() || '';
    const project = this.projects.find(p => p.name === projectName);
    
    if (project) {
      // Toggle the flipped state
      project.isFlipped = !project.isFlipped;
      
      // Stop propagation for buttons inside the card to prevent toggling when clicking buttons
      const buttons = projectCard.querySelectorAll('button');
      buttons.forEach(button => {
        button.addEventListener('click', (e) => {
          e.stopPropagation();
        }, { once: true });
      });
    }
  }
}

