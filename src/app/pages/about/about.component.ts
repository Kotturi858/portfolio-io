import { CdkAccordionModule } from '@angular/cdk/accordion';
import {
  ChangeDetectionStrategy,
  Component,
} from '@angular/core';
@Component({
  selector: 'app-about',
  imports: [
    CdkAccordionModule,
  ],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutComponent {
  readonly items = [
    { eyebrow: '01. Technical stack', title: 'Core Technologies' },
    { eyebrow: '02. Career', title: 'Professional Experience' },
    { eyebrow: '03. Background', title: 'Education' },
  ];
  readonly coreStack = ['Java', 'Spring Boot', 'Angular', 'Node.js', 'PostgreSQL', 'AWS'];
  readonly supportingSkills = [
    { area: 'Architecture', skills: ['Microservices', 'Event-driven architecture', 'Serverless architecture'] },
    { area: 'Application development', skills: ['TypeScript', 'JavaScript', 'RxJS'] },
    { area: 'Data', skills: ['Oracle', 'Database indexing', 'Query optimization'] },
    { area: 'Delivery & quality', skills: ['CI/CD', 'JUnit', 'Jasmine'] },
  ];
}
