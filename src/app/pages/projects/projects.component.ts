import { ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, inject, OnDestroy, ViewChild } from '@angular/core';

interface ProjectCard {
  name: string;
  category: string;
  description: string;
  problem: string;
  architecture: string;
  highlights: string[];
  tags: string[];
  blueprintImage?: string;
  redirectionUrl?: string;
  demoVideoUrl?: string;
  pinColor: string;
  tilt: string;
}

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './projects.component.scss',
})
export class ProjectsComponent implements OnDestroy {
  private readonly changeDetector = inject(ChangeDetectorRef);
  @ViewChild('dialogCloseButton') private dialogCloseButton?: ElementRef<HTMLButtonElement>;
  @ViewChild('projectDialog') private projectDialog?: ElementRef<HTMLElement>;

  selectedProject: ProjectCard | null = null;
  isDialogClosing = false;
  private focusReturnElement?: HTMLButtonElement;
  private previousBodyOverflow = '';
  private closeDialogTimeout?: ReturnType<typeof setTimeout>;

  readonly projects: ProjectCard[] = [
    {
      name: 'Portfolio',
      category: 'Personal portfolio',
      blueprintImage: '/assets/project-blueprints/portfolio.png',
      redirectionUrl: 'https://kotturi.netlify.app/',
      description: 'A portfolio of my full-stack experience, selected projects, and ways to get in touch.',
      problem: 'Gives visitors one clear place to understand my background, explore my work, and find ways to connect.',
      architecture: 'Angular pages with Bootstrap, Angular Material, and motion-enhanced interactions.',
      highlights: [
        'Separate Home, Projects, About, and Résumé pages.',
        'Project stories and a portfolio assistant interface.',
      ],
      tags: ['Angular', 'Bootstrap', 'Angular Material', 'Animations'],
      pinColor: '#ff785f',
      tilt: '-1deg',
    },
    {
      name: 'Quizzie',
      category: 'Programming quiz platform',
      blueprintImage: '/assets/project-blueprints/quizzie.png',
      description: 'A programming quiz platform built with Angular, Spring Boot, and PostgreSQL.',
      problem: 'Provides a dedicated web experience for practising programming knowledge through quizzes.',
      architecture: 'Angular, PrimeNG, and RxJS for the interface, with a Spring Boot and PostgreSQL application stack.',
      highlights: [
        'Programming-focused quiz experience.',
        'Java and Angular full-stack implementation.',
      ],
      tags: ['Angular', 'PrimeNG', 'RxJS', 'Spring Boot', 'PostgreSQL'],
      pinColor: '#638cff',
      tilt: '1.2deg',
    },
    {
      name: 'Kotturi Toaster',
      category: 'Angular notification library',
      blueprintImage: '/assets/project-blueprints/kotturi-toaster.png',
      redirectionUrl: 'https://kotturi-toaster-demo.vercel.app/',
      description: 'An Angular toast library with configurable placement, duration, sticky alerts, and animations.',
      problem: 'Lets Angular projects add reusable toast notifications without rebuilding notification behavior for each app.',
      architecture: 'A TypeScript and Angular library packaged for reuse through npm.',
      highlights: [
        'Configurable placement and display duration.',
        'Sticky alerts and animated notifications.',
      ],
      tags: ['Angular', 'npm', 'TypeScript'],
      pinColor: '#ff785f',
      tilt: '0.8deg',
    },
  ];

  openProjectFromCard(project: ProjectCard, card: HTMLElement): void {
    const trigger = card.querySelector<HTMLButtonElement>('.learn-more');
    if (trigger) this.openProjectDetails(project, trigger);
  }

  openProjectDetails(project: ProjectCard, trigger: HTMLButtonElement): void {
    if (this.closeDialogTimeout) clearTimeout(this.closeDialogTimeout);
    this.isDialogClosing = false;
    this.focusReturnElement = trigger;
    this.previousBodyOverflow = document.body.style.overflow;
    this.selectedProject = project;
    document.body.style.overflow = 'hidden';
    setTimeout(() => {
      const dialog = this.projectDialog?.nativeElement;
      const source = trigger.closest('.project-card')?.getBoundingClientRect();
      const target = dialog?.getBoundingClientRect();
      this.dialogCloseButton?.nativeElement.focus();

      if (!dialog || !source || !target?.width || !target.height || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const animation = dialog.animate(
        [
          {
            transformOrigin: 'top left',
            transform: `translate(${source.left - target.left}px, ${source.top - target.top}px) scale(${source.width / target.width}, ${source.height / target.height})`,
            opacity: 0.7,
          },
          { transformOrigin: 'top left', transform: 'translate(0, 0) scale(1, 1)', opacity: 1 },
        ],
        { duration: 360, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)', fill: 'both' },
      );
      animation.onfinish = () => animation.cancel();
    });
  }

  closeProjectDetails(): void {
    if (!this.selectedProject || this.isDialogClosing) return;

    this.projectDialog?.nativeElement.getAnimations().forEach((animation) => animation.cancel());
    this.isDialogClosing = true;
    this.closeDialogTimeout = setTimeout(() => {
      const focusTarget = this.focusReturnElement;
      this.selectedProject = null;
      this.isDialogClosing = false;
      document.body.style.overflow = this.previousBodyOverflow;
      this.focusReturnElement = undefined;
      this.closeDialogTimeout = undefined;
      this.changeDetector.detectChanges();
      focusTarget?.focus();
    }, 170);
  }

  ngOnDestroy(): void {
    if (this.closeDialogTimeout) clearTimeout(this.closeDialogTimeout);
    if (this.selectedProject) document.body.style.overflow = this.previousBodyOverflow;
  }
}
