import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { AlertsComponent } from './components/alerts/alerts.component';
import { AccordionComponent } from './components/accordion/accordion.component';
import { BadgesComponent } from './components/badges/badges.component';
import { BreadcrumbsComponent } from './components/breadcrumbs/breadcrumbs.component';
import { ButtonsComponent } from './components/buttons/buttons.component';
import { CardsComponent } from './components/cards/cards.component';
import { CarouselComponent } from './components/carousel/carousel.component';
import { ChartsApexchartsComponent } from './components/charts-apexcharts/charts-apexcharts.component';
import { ChartsChartjsComponent } from './components/charts-chartjs/charts-chartjs.component';
import { FormsEditorsComponent } from './components/forms-editors/forms-editors.component';
import { FormsElementsComponent } from './components/forms-elements/forms-elements.component';
import { FormsLayoutsComponent } from './components/forms-layouts/forms-layouts.component';
import { IconsBootstrapComponent } from './components/icons-bootstrap/icons-bootstrap.component';
import { IconsBoxiconsComponent } from './components/icons-boxicons/icons-boxicons.component';
import { IconsRemixComponent } from './components/icons-remix/icons-remix.component';
import { ListGroupComponent } from './components/list-group/list-group.component';
import { PaginationComponent } from './components/pagination/pagination.component';
import { ProgressComponent } from './components/progress/progress.component';
import { SpinnersComponent } from './components/spinners/spinners.component';
import { TablesDataComponent } from './components/tables-data/tables-data.component';
import { TablesGeneralComponent } from './components/tables-general/tables-general.component';
import { TabsComponent } from './components/tabs/tabs.component';
import { TooltipsComponent } from './components/tooltips/tooltips.component';
import { PagesBlankComponent } from './pages/pages-blank/pages-blank.component';
import { PagesContactComponent } from './pages/pages-contact/pages-contact.component';
import { PagesError404Component } from './pages/pages-error404/pages-error404.component';
import { PagesFaqComponent } from './pages/pages-faq/pages-faq.component';
import { PagesLoginComponent } from './pages/pages-login/pages-login.component';
import { PagesRegisterComponent } from './pages/pages-register/pages-register.component';
import { UsersProfileComponent } from './pages/users-profile/users-profile.component';
import { PartieComponent } from './components/partie/partie.component';
import { FormProduitComponent } from './components/form-produit/form-produit.component';
import { UtilisateurComponent } from './components/utilisateur/utilisateur.component';
import { ProfileComponent } from './components/profile/profile.component';
import { CompteurComponent } from './components/compteur/compteur.component';
import { ListeTablesComponent } from './components/liste-tables/liste-tables.component';
import { ListePsComponent } from './components/liste-ps/liste-ps.component';
import { NvPartieComponent } from './components/nv-partie/nv-partie.component';
import { ListePartiesComponent } from './components/liste-parties/liste-parties.component';
import { TblPartieComponent } from './components/tbl-partie/tbl-partie.component';
import { ListeCompteurComponent } from './components/liste-compteur/liste-compteur.component';
import { TblPartiebComponent } from './components/tbl-partieb/tbl-partieb.component';
import { ModalContainerComponent } from './components/modal-container/modal-container.component';
import { FormMembreComponent } from './components/form-membre/form-membre.component';
import { LoginComponent } from './pages/login/login.component';
import { HomeComponent } from './pages/home/home.component';
import { ListeMembreComponent } from './components/liste-membre/liste-membre.component';
import { ListeProduitsComponent } from './components/liste-produits/liste-produits.component';
import { FormPlaystationComponent } from './components/form-playstation/form-playstation.component';
import { FormTableComponent } from './components/form-table/form-table.component';
import { ModalConsoComponent } from './components/modal-conso/modal-conso.component';
import { FormConsoComponent } from './components/form-conso/form-conso.component';
import { ListeMouvementComponent } from './components/liste-mouvement/liste-mouvement.component';
import { ClotureComponent } from './components/cloture/cloture.component';
import { FormDepenseComponent } from './components/form-depense/form-depense.component';
import { ListeParamComponent } from './components/liste-param/liste-param.component';
import { FormAjoutrecetteComponent } from './components/form-ajoutrecette/form-ajoutrecette.component';
import { FormeStockComponent } from './components/forme-stock/forme-stock.component';
import { ChartTestComponent } from './components/chart-test/chart-test.component';




const routes: Routes = [
  


   { path: '', pathMatch: 'full', redirectTo: 'login'}, 
   { path: 'home', component: HomeComponent },
   { path: 'dashboard', component: DashboardComponent },
  { path: 'alerts', component: AlertsComponent },
  { path: 'accordion', component: AccordionComponent },
  { path: 'badges', component: BadgesComponent },
  { path: 'breadcrumbs', component: BreadcrumbsComponent },
  { path: 'buttons', component: ButtonsComponent },
  { path: 'cards', component: CardsComponent },
  { path: 'carousel', component: CarouselComponent },
  { path: 'charts-apexcharts', component: ChartsApexchartsComponent },
  { path: 'charts-chartjs', component: ChartsChartjsComponent },
  { path: 'form-editors', component: FormsEditorsComponent },
  { path: 'form-elements', component: FormsElementsComponent },
  { path: 'form-layouts', component: FormsLayoutsComponent },
  { path: 'icons-bootstrap', component: IconsBootstrapComponent },
  { path: 'icons-boxicons', component: IconsBoxiconsComponent },
  { path: 'icons-remix', component: IconsRemixComponent },
  { path: 'list-group', component: ListGroupComponent },
  { path: 'pagination', component: PaginationComponent },
  { path: 'progress', component: ProgressComponent },
  { path: 'spinners', component: SpinnersComponent },
  { path: 'tables-data', component: TablesDataComponent },
  { path: 'tables-general', component: TablesGeneralComponent },
  { path: 'tabs', component: TabsComponent },
  { path: 'tooltips', component: TooltipsComponent },
  { path: 'pages-blank', component: PagesBlankComponent },
  { path: 'pages-contact', component: PagesContactComponent },
  { path: 'pages-error404', component: PagesError404Component },
  { path: 'pages-faq', component: PagesFaqComponent },
  { path: 'pages-login', component: PagesLoginComponent },  
  { path: 'pages-register', component: PagesRegisterComponent },
  { path: 'user-profile', component: UsersProfileComponent },
 

  { path: 'app-partie', component: PartieComponent },
  
  { path: 'app-form-produit', component: FormProduitComponent},
  { path: 'app-utilisateur', component: UtilisateurComponent},
  { path: 'app-profile', component: ProfileComponent},
  { path: 'app-compteur', component: CompteurComponent},
   { path: 'app-liste-tables', component: ListeTablesComponent},
  { path: 'app-liste-ps', component: ListePsComponent},
  { path: 'app-nv-partie', component: NvPartieComponent},
  { path: 'app-liste-parties', component: ListePartiesComponent},
  { path: 'app-tbl-partie', component: TblPartieComponent},
  { path: 'app-tbl-partieb', component: TblPartiebComponent},
  { path: 'app-liste-compteur', component: ListeCompteurComponent},
  { path: 'app-modal-container', component: ModalContainerComponent} ,
  { path: 'app-form-conso', component: FormConsoComponent} ,
  { path: 'app-form-membre', component: FormMembreComponent},
  { path: 'app-liste-membre', component: ListeMembreComponent},
  { path: 'app-liste-produits', component: ListeProduitsComponent},
  { path: 'app-form-playstation', component: FormPlaystationComponent},
  { path: 'app-form-table', component: FormTableComponent },
  { path: 'app-liste-mouvement', component: ListeMouvementComponent },
  { path: 'app-cloture', component: ClotureComponent },
  { path: 'app-form-depense', component: FormDepenseComponent} ,
  { path: 'app-liste-param', component: ListeParamComponent},
  { path: 'app-form-ajoutrecette', component: FormAjoutrecetteComponent},
  { path: 'app-form-stock', component: FormeStockComponent} ,
  {path: 'app-chart-test', component: ChartTestComponent}
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
