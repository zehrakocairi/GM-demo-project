import { Component, model, signal } from "@angular/core";
import { ClientDto } from "../../models/model-stack";
import { ClientService } from "../../services/client.service";
import { ClientFormComponent } from "../client-form/client-form.component";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { first, take } from "rxjs";

@Component({
  selector: "app-client-list",
  imports: [ClientFormComponent],
  standalone: true,
  templateUrl: "./client-list.component.html",
  styleUrl: "./client-list.component.scss",
})
export class ClientListComponent {
  constructor(private clientService: ClientService) {}

  clients = model.required<ClientDto[]>();
  showEditFormFor = signal("");

  editClient(id: string) {
    if (this.showEditFormFor() === id) {
      this.showEditFormFor.set("");
      return;
    }
    this.showEditFormFor.set(id);
  }

  deleteClient(id: string) {
    this.clientService
      .deleteClient(id)
      .pipe(first())
      .subscribe(() => {
        alert("Your client has been deleted!");
        this.clients.update((c) => c.filter((client) => client.id !== id));
      });
  }

  updateClient(id: string) {
    this.clientService
      .updateClient(
        id,
        this.clients().find((client) => client.id === id)
      )
      .pipe(first())
      .subscribe(() => {
        alert("Your client has been updated!");
        this.showEditFormFor.set("");
      });
  }
}
