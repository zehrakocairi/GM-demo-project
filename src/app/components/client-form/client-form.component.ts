import { Component, computed, input, model, output, ChangeDetectionStrategy, signal, OnInit } from "@angular/core";
import { ClientDto } from "../../models/model-stack";
import { FormsModule } from "@angular/forms";

@Component({
  selector: "app-client-form",
  imports: [FormsModule],
  templateUrl: "./client-form.component.html",
  styleUrl: "./client-form.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClientFormComponent implements OnInit {
  ngOnInit() {
    this.validateForm();
  }

  client = model.required<ClientDto>();
  onClientUpdated = output();
  onClientCreated = output();
  isCreate = computed(() => !this.client().id);
  isFormValid = signal(false);
  formValid = computed(() => {});

  validateForm() {
    const c = this.client();
    const first = c.firstName?.trim();
    const last = c.lastName?.trim();
    const birth = c.birthdate?.trim();
    this.isFormValid.set(first != "" && last != "" && birth != "");
  }

  createClient() {
    if (!this.isFormValid()) return;
    this.onClientCreated.emit();
  }

  updateClient() {
    if (!this.isFormValid()) return;
    this.onClientUpdated.emit();
  }
}
