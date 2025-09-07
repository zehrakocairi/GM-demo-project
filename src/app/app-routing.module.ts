import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { ClientsComponent } from "./pages/clients/clients.component";
import { HomeComponent } from "./pages/home/home.component";

const routes: Routes = [
  {
    path: "clients",
    component: ClientsComponent,
  },
  {
    path: "",
    component: HomeComponent,
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
