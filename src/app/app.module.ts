import { Injectable, NgModule, isDevMode } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './layouts/header/header.component';
import { FooterComponent } from './layouts/footer/footer.component';
import { SidebarComponent } from './layouts/sidebar/sidebar.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { AlertsComponent } from './components/alerts/alerts.component';
import { AccordionComponent } from './components/accordion/accordion.component';
import { BadgesComponent } from './components/badges/badges.component';
import { BreadcrumbsComponent } from './components/breadcrumbs/breadcrumbs.component';
import { ButtonsComponent } from './components/buttons/buttons.component';
import { CardsComponent } from './components/cards/cards.component';
import { CarouselComponent } from './components/carousel/carousel.component';
import { ListGroupComponent } from './components/list-group/list-group.component';
import { TabsComponent } from './components/tabs/tabs.component';
import { PaginationComponent } from './components/pagination/pagination.component';
import { ProgressComponent } from './components/progress/progress.component';
import { SpinnersComponent } from './components/spinners/spinners.component';
import { TooltipsComponent } from './components/tooltips/tooltips.component';
import { FormsElementsComponent } from './components/forms-elements/forms-elements.component';
import { FormsLayoutsComponent } from './components/forms-layouts/forms-layouts.component';
import { FormsEditorsComponent } from './components/forms-editors/forms-editors.component';
import { TablesGeneralComponent } from './components/tables-general/tables-general.component';
import { TablesDataComponent } from './components/tables-data/tables-data.component';
import { ChartsChartjsComponent } from './components/charts-chartjs/charts-chartjs.component';
import { ChartsApexchartsComponent } from './components/charts-apexcharts/charts-apexcharts.component';
import { IconsBootstrapComponent } from './components/icons-bootstrap/icons-bootstrap.component';
import { IconsRemixComponent } from './components/icons-remix/icons-remix.component';
import { IconsBoxiconsComponent } from './components/icons-boxicons/icons-boxicons.component';
import { UsersProfileComponent } from './pages/users-profile/users-profile.component';
import { PagesFaqComponent } from './pages/pages-faq/pages-faq.component';
import { PagesContactComponent } from './pages/pages-contact/pages-contact.component';
import { PagesRegisterComponent } from './pages/pages-register/pages-register.component';
import { PagesLoginComponent } from './pages/pages-login/pages-login.component';
import { PagesError404Component } from './pages/pages-error404/pages-error404.component';
import { PagesBlankComponent } from './pages/pages-blank/pages-blank.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms'; 

import { PartieComponent } from './components/partie/partie.component';

import { HttpClientModule, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest, HTTP_INTERCEPTORS } from '@angular/common/http';
import { FormProduitComponent } from './components/form-produit/form-produit.component';
import { UtilisateurComponent } from './components/utilisateur/utilisateur.component';
import { ProfileComponent } from './components/profile/profile.component';
import { ModalProduitComponent } from './components/modal-produit/modal-produit.component';
import { CompteurComponent } from './components/compteur/compteur.component';
import { RsidebarComponent } from './layouts/rsidebar/rsidebar.component';
import { ListeTablesComponent } from './components/liste-tables/liste-tables.component';
import { ListePsComponent } from './components/liste-ps/liste-ps.component';
import { NvPartieComponent } from './components/nv-partie/nv-partie.component';
import { ListePartiesComponent } from './components/liste-parties/liste-parties.component';
import { TblPartieComponent } from './components/tbl-partie/tbl-partie.component';
import { MatTableModule } from '@angular/material/table' ;
import { MatIconModule } from '@angular/material/icon';
import {MatNativeDateModule} from '@angular/material/core';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import { ListeCompteurComponent } from './components/liste-compteur/liste-compteur.component';
import {MatExpansionModule} from '@angular/material/expansion';
import { TblPartiebComponent } from './components/tbl-partieb/tbl-partieb.component';
import { FactureComponent } from './components/facture/facture.component';
import { ListeConsomationComponent } from './components/liste-consomation/liste-consomation.component';
import { DialogFactureComponent } from './components/dialog-facture/dialog-facture.component';
import {  MatDialogModule } from '@angular/material/dialog';
import { PayementComponent } from './payement/payement.component';
import { ModalContainerComponent } from './components/modal-container/modal-container.component';
import { ModalContentComponent } from './components/modal-content/modal-content.component';
import { ModalConsoComponent } from './components/modal-conso/modal-conso.component';
import { ModalClotureComponent } from './components/modal-cloture/modal-cloture.component';
import { FormMembreComponent } from './components/form-membre/form-membre.component';
import { ModalPaymentComponent } from './components/modal-payment/modal-payment.component';
import { ModalRechargeComponent } from './components/modal-recharge/modal-recharge.component';

import { EventService } from './services/event.service';
import { HomeComponent } from './pages/home/home.component';
import { LoginComponent } from './pages/login/login.component';

import { Observable } from 'rxjs';
import { httpInterceptorProviders } from './helpers/http.interceptor';
import { ProfilComponent } from './components/profil/profil.component';
import { BoardAdminComponent } from './components/board-admin/board-admin.component';
import { AutocompletePipe } from './autocomplete.pipe';
import { ListeMembreComponent } from './components/liste-membre/liste-membre.component';
import { ListeProduitsComponent } from './components/liste-produits/liste-produits.component';
import { FormTableComponent } from './components/form-table/form-table.component';
import { FormPlaystationComponent } from './components/form-playstation/form-playstation.component';
import { SesionComponent } from './components/sesion/sesion.component';
import { FormConsoComponent } from './components/form-conso/form-conso.component';
import { ListeMouvementComponent } from './components/liste-mouvement/liste-mouvement.component';
import { ClotureComponent } from './components/cloture/cloture.component';
import { FormDepenseComponent } from './components/form-depense/form-depense.component';
import { JwtModule } from '@auth0/angular-jwt';
import { environment } from 'src/environments/environment';
import { ListeParamComponent } from './components/liste-param/liste-param.component';
import { NgbDatepickerModule, NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { DatepickerI18nComponent } from './components/datepicker-i18n/datepicker-i18n.component';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { TimerComponent } from './components/timer/timer.component';
import { ModalNvpartieComponent } from './components/modal-nvpartie/modal-nvpartie.component';
import { FormAjoutrecetteComponent } from './components/form-ajoutrecette/form-ajoutrecette.component';
import { FormeStockComponent } from './components/forme-stock/forme-stock.component';

import { NgApexchartsModule } from "ng-apexcharts";
import { ChartTestComponent } from './components/chart-test/chart-test.component';





const AUTH_API = environment.host;

export function tokenGetter() {
  return localStorage.getItem("access_token");
}


@NgModule({
  declarations: [
    
    AppComponent,
    HeaderComponent,
    FooterComponent,
    SidebarComponent,
    DashboardComponent,
    AlertsComponent,
    AccordionComponent,
    BadgesComponent,
    BreadcrumbsComponent,
    ButtonsComponent,
    CardsComponent,
    CarouselComponent,
    ListGroupComponent,

    TabsComponent,
    PaginationComponent,
    ProgressComponent,
    SpinnersComponent,
    TooltipsComponent,
    FormsElementsComponent,
    FormsLayoutsComponent,
    FormsEditorsComponent,
    TablesGeneralComponent,
    TablesDataComponent,
    ChartsChartjsComponent,
    ChartsApexchartsComponent,
    IconsBootstrapComponent,
    IconsRemixComponent,
    IconsBoxiconsComponent,
    UsersProfileComponent,
    PagesFaqComponent,
    PagesContactComponent,
    PagesRegisterComponent,
    PagesLoginComponent,
    PagesError404Component,
    PagesBlankComponent,
    
    PartieComponent,
         
         FormProduitComponent,
         UtilisateurComponent,
         ProfileComponent,
         ModalProduitComponent,
         CompteurComponent,
         RsidebarComponent,
         ListeTablesComponent,
         ListePsComponent,
         NvPartieComponent,
         ListePartiesComponent,
         TblPartieComponent,
         ListeCompteurComponent,
         TblPartiebComponent,
         FactureComponent,
         ListeConsomationComponent,
         DialogFactureComponent,
         PayementComponent,
         ModalContainerComponent,
         ModalContentComponent,
         ModalConsoComponent,
         ModalClotureComponent,
         FormMembreComponent,
         ModalPaymentComponent,
         ModalRechargeComponent,
         AlertsComponent,
         HomeComponent,
         LoginComponent,
         
         ProfilComponent,
         BoardAdminComponent,
         AutocompletePipe,
         ListeMembreComponent,
         ListeProduitsComponent,
         FormTableComponent,
         FormPlaystationComponent,
         SesionComponent,
         FormConsoComponent,
         ListeMouvementComponent,
         ClotureComponent,
         FormDepenseComponent,
         ListeParamComponent,
         DatepickerI18nComponent,
         TimerComponent,
         ModalNvpartieComponent,
         FormAjoutrecetteComponent,
         FormeStockComponent,
         ChartTestComponent,
         
         
         
 

        
         
         

         

  ],
  imports: [
    
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    MatTableModule,
    MatIconModule,
    MatNativeDateModule,
    MatFormFieldModule,
    MatInputModule,
    MatAutocompleteModule,
    BrowserAnimationsModule,
    MatExpansionModule,
    MatDialogModule,
    NgbDatepickerModule,
    JwtModule.forRoot({
      config: {
        tokenGetter: tokenGetter,
        allowedDomains: ["g8.com"],
        disallowedRoutes: ["AUTH_API"],
      },
    }),
    NgbModule,

    NgApexchartsModule,
    
  
  ],
  //,httpInterceptorProviders
  providers: [EventService],
  bootstrap: [AppComponent],
  entryComponents: [ ModalContentComponent,ModalConsoComponent ]
  
})
export class AppModule { }
export class MaterialModule { }


