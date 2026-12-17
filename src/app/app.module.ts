import { ComparisonComponent } from './pages/comparison.component';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './pages/home/home.component';
import { ContactComponent } from './pages/contact/contact.component';
import { ContentComponent } from './pages/content.component';

@NgModule({
  declarations:[AppComponent, HomeComponent, ContactComponent, ContentComponent, ComparisonComponent],
  imports:[BrowserModule, AppRoutingModule],
  bootstrap:[AppComponent]
})
export class AppModule {}
