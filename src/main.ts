import { bootstrapApplication } from '@angular/platform-browser'; 
import { importProvidersFrom } from '@angular/core';
import { HttpClientModule } from '@angular/common/http'; // ✅ for HTTP requests
import { App } from './app/app';
import { appConfig } from './app/app.config';

bootstrapApplication(App, {
  ...appConfig,
  providers: [
    ...(appConfig.providers || []), // keep existing providers
    importProvidersFrom(HttpClientModule), // ✅ add HttpClientModule
  ]
})
.catch((err) => console.error(err));