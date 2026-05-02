import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { CssHighLighterDirective } from './directives/cssHighLighter.directive';
import { CssHighLighterWithRendrerDirective } from './directives/CssHighLighterWithRendrer.directive';
import { LowerCaseDirective } from './lower-case.directive';
import { CreditCardDirective } from './directives/credit-card.directive';

@NgModule({
  declarations: [
    AppComponent,
    CssHighLighterDirective,
    CssHighLighterWithRendrerDirective,
    LowerCaseDirective,
    CreditCardDirective
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
