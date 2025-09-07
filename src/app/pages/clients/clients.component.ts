import { Component, computed, signal } from "@angular/core";
import { ClientService } from "../../services/client.service";
import { ClientDto } from "../../models/model-stack";
import { ClientListComponent } from "../../components/client-list/client-list.component";
import { ClientFilterComponent } from "../../components/client-filter/client-filter.component";
import { ClientFormComponent } from "../../components/client-form/client-form.component";
import { first } from "rxjs";

@Component({
  selector: "app-clients",
  imports: [ClientListComponent, ClientFilterComponent, ClientFormComponent],
  templateUrl: "./clients.component.html",
  styleUrls: ["./clients.component.scss"],
})
export class ClientsComponent {
  showNewClientForm: boolean = false;
  newClient = signal(new ClientDto());

  searchTerm = signal<string>("");
  searchByActive = signal<boolean | undefined>(undefined);
  clients = signal<ClientDto[]>([]);
  filteredClients = computed<ClientDto[]>(() => {
    const searchTerm = this.searchTerm().toLowerCase();
    const isActive = this.searchByActive();

    return this.clients()
      .filter((client) => client.firstName.toLowerCase().includes(searchTerm))
      .filter((client) => isActive === undefined || client.isActive === isActive);
  });

  constructor(private clientService: ClientService) {
    this.clientService
      .getClients()
      .pipe(first())
      .subscribe((data) => {
        this.clients.set(data as ClientDto[]);
      });
  }

  createClient() {
    this.showNewClientForm = true;
    this.clientService
      .createClient(this.newClient())
      .pipe(first())
      .subscribe((data) => {
        this.clients.update((c) => [...c, data] as ClientDto[]);
        this.newClient.set(new ClientDto(undefined));
        this.showNewClientForm = false;
      });
  }
}
