import 'zone.js/node';
import { NgModule } from '@angular/core';
import { ServerModule, renderModule } from '@angular/platform-server';
import { AppModule } from './app/app.module';
import { AppComponent } from './app/app.component';
import { pages } from './app/site-pages';

@NgModule({imports:[AppModule, ServerModule], bootstrap:[AppComponent]})
class AppServerModule {}

export const contentPages = pages;
export const renderPage = (document: string, url: string) => renderModule(AppServerModule, {document, url});
