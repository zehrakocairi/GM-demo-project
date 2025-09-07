import { Component, model } from "@angular/core";
import { FormsModule } from "@angular/forms";

@Component({
  selector: "app-client-filter",
  imports: [FormsModule],
  standalone: true,
  templateUrl: "./client-filter.component.html",
  styleUrl: "./client-filter.component.scss",
})
export class ClientFilterComponent {
  searchTerms = model.required<string>();
  searchByActive = model<boolean | undefined>();

  clearFilters() {
    this.searchTerms.set("");
    this.searchByActive.set(undefined);
  }
}
