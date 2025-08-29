import { faker } from "@faker-js/faker";

const generateFakeListing = () => {
  return {
    address: {
      street: faker.location.streetAddress(false),
      city: faker.location.city(),
      state: faker.location.state({ abbreviated: true }),
      zip: faker.number.int({ min: 10000, max: 99999 }),
    },

    tags: faker.helpers.arrayElement([
      "New Listings",
      "Price Reduced",
      "Open Houses",
      "Recently Sold",
      "New Construction",
      "New Home Communities",
      "Land",
      "Foreclosures",
    ]),
    image: [],
    images: [],
    price: faker.number.int({ min: 100000, max: 1000000, multipleOf: 100 }),
    bedrooms: faker.number.int({ min: 2, max: 6 }),
    bathrooms: faker.number.int({ min: 1, max: 4 }),
    sqftHouse: faker.number.int({ min: 900, max: 3500, multipleOf: 10 }),
    sqftLot: faker.number.int({ min: 3500, max: 12000, multipleOf: 10 }),
    garage: faker.number.int({ min: 0, max: 3 }),
    yearBuilt: faker.number.int({ min: 2000, max: 2024 }),
    listingAgent: {
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      phone: faker.phone.number({ style: "national" }),
      brokerage: `${faker.person.lastName()} Realty`,
    },
    dateListed: faker.number.int({ min: 2000, max: 2024 }),
    views: faker.number.int({ min: 0, max: 1000 }),
    featured: faker.datatype.boolean(),
  };
};

export const generateFakeListings = (length) => {
  const listings = [];
  Array.from({ length: length }).forEach(() => {
    listings.push(generateFakeListing());
  });
  return listings;
};


