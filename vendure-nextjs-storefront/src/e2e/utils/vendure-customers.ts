import faker from 'faker/locale/en_GB';

type Customer = {
    firstName: string;
    lastName: string;
    emailAddress: string;
    phoneNumber: string;
    password: string;
}

type Address = {
    fullName: string,
    streetLine1: string,
    city: string,
    province: string,
    postalCode: string,
    countryCode: string,
}

export function getCustomers(count: number): Array<{ customer: Customer; address: Address }> {
    faker.seed(1);
    const results: Array<{ customer: Customer; address: Address }> = [];
    for (let i = 0; i < count; i++) {
        const firstName = faker.name.firstName();
        const lastName = faker.name.lastName();
        const customer: Customer = {
            firstName,
            lastName,
            emailAddress: faker.internet.email(firstName, lastName),
            phoneNumber: faker.phone.phoneNumber(),
            password: 'test'
        };
        const address: Address = {
            fullName: `${firstName} ${lastName}`,
            streetLine1: faker.address.streetAddress(),
            city: faker.address.city(),
            province: faker.address.county(),
            postalCode: faker.address.zipCode(),
            countryCode: 'GB',
        };
        results.push({ customer, address });
    }
    return results;
}
