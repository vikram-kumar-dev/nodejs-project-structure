import { faker } from "@faker-js/faker";

export const generateUser = () => {
  return {
    name: faker.person.fullName(),
    email: faker.internet.email().toLowerCase(),
    password: "123456", // keep fixed for tests
    role: "USER",
  };
};
