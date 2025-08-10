import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
import { provideRouter } from '@angular/router';
import { DogComponent } from './app/dog/dog.component';
import { CatComponent } from './app/cat/cat.component';

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter([
      { path: 'dogs', component: DogComponent },
      { path: 'cats', component: CatComponent },
    ]),
  ],
}).catch((err) => console.error(err));
