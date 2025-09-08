import { faker } from '@faker-js/faker';

export class FakeDataUtil {
  static randomFirstName(): string {
    return faker.person.firstName();
  }

  static randomLastName(): string {
    return faker.person.lastName();
  }

 static randomMiddleName(): string {
    return faker.person.middleName();
  }

  static randomFullName(): string {
    return faker.person.fullName();
  }

  static randomEmployeeId(): string {
return faker.number.int({ min: 10000, max: 99999 });
  }

  static randomEmail(): string {
return faker.internet.email().toLowerCase();
  }

  static randomPhone(): string {
    return '+91-'+faker.string.numeric(10);
  }

  static randomDateOfBirth(): string {
return faker.date.birthdate({ min: 18, max: 60, mode: 'age' }).toISOString().split('T')[0];
  }

  static randomPassword(): string {
      return "@123";
    }

}