export class ClientDto {
  id: string | undefined;
  firstName: string;
  lastName: string;
  birthdate: string;
  isActive: boolean;

  constructor(id: string | undefined = undefined, firstName: string = "", lastName: string = "", birthdate: string = "", isActive: boolean = false) {
    this.id = id;
    this.firstName = firstName;
    this.lastName = lastName;
    this.birthdate = birthdate;
    this.isActive = isActive;
  }
}

export class CreateClientDto {
  firstName: string;
  lastName: string;
  birthdate: string;
  isActive: boolean;

  constructor(firstName: string = "", lastName: string = "", birthdate: string = "", isActive: boolean = false) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.birthdate = birthdate;
    this.isActive = isActive;
  }
}
