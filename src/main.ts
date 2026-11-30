import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

const legacyLinks: Record<string, string> = {
  '#home': '/', '#projects': '/projects', '#about': '/about',
  '#contacts': '/#contact', '#resume': '/assets/Bharath_Kotturi.pdf',
};
const destination = location.pathname === '/' ? legacyLinks[location.hash] : undefined;
if (destination === '/assets/Bharath_Kotturi.pdf') {
  location.replace(destination);
} else {
  if (destination) history.replaceState(history.state, '', destination);
  bootstrapApplication(AppComponent, appConfig)
    .catch((err) => console.error(err));
}

