export class ResponseValidator {

    static validateContact(response: any) {

        return (
            response.firstName &&
            response.lastName &&
            response.email
        );
    }
}