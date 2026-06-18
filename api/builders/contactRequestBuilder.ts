export class ContactRequestBuilder {

    private payload: any = {};

    withFirstName(firstName: string) {
        this.payload.firstName = firstName;
        return this;
    }

    withLastName(lastName: string) {
        this.payload.lastName = lastName;
        return this;
    }

    withEmail(email: string) {
        this.payload.email = email;
        return this;
    }

    build() {
        return this.payload;
    }
}