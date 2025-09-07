import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { CreateClientDto } from "../models/model-stack";

@Injectable({
  providedIn: "root",
})
export class ClientService {
  readonly baseUrl = "http://localhost:3000";

  constructor(protected http: HttpClient) {}

  getClients() {
    return this.http.get(`${this.baseUrl}/clients`);
  }

  createClient(client: CreateClientDto) {
    return this.http.post(`${this.baseUrl}/clients`, client);
  }

  deleteClient(id: string) {
    return this.http.delete(`${this.baseUrl}/clients/${id}`);
  }

  updateClient(id: string, client: any) {
    return this.http.put(`${this.baseUrl}/clients/${id}`, client);
  }
}
