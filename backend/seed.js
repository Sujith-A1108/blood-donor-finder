const mongoose = require('mongoose');
const { faker } = require('@faker-js/faker');
const Donor = require('./models/Donor');

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];
const CITIES = ['Mysuru', 'Bengaluru', 'Mangaluru', 'Hubballi', 'Belagavi', 'Tumakuru'];

// Generate a 10-digit Indian mobile number starting with 6-9
function randomPhone() {
  const firstDigit = faker.number.int({ min: 6, max: 9 });
  const rest = faker.string.numeric(9);
  return `${firstDigit}${rest}`;
}

async function seedDonors() {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/blood_donor_db');
    console.log('Connected to MongoDB');

    const donors = Array.from({ length: 100 }, () => ({
      name: faker.person.fullName(),
      bloodGroup: faker.helpers.arrayElement(BLOOD_GROUPS),
      city: faker.helpers.arrayElement(CITIES),
      phone: randomPhone(),
    }));

    // Optional: clear old test data first so you don't stack duplicates
    // await Donor.deleteMany({});

    const inserted = await Donor.insertMany(donors);
    console.log(`Successfully pushed ${inserted.length} donor records!`);
  } catch (err) {
    console.error('Seed error:', err);
  } finally {
    await mongoose.disconnect();
  }
}

seedDonors();