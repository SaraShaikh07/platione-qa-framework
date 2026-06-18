export class ContactDbSeeder {

    async insertContact(data: any) {

        console.log("Inserting Contact into Database");

        return true;
    }

    async deleteContact(id: number) {

        console.log(`Deleting Contact ${id} from Database`);
    }
}