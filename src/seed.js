require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

const users = [
  {
    name: 'Admin User',
    email: 'admin@college.edu',
    password: 'admin123',
    role: 'Admin',
    branch: 'CSE'
  },
  {
    name: 'CSE Coordinator',
    email: 'coordinator@cse.edu',
    password: 'coord123',
    role: 'Coordinator',
    branch: 'CSE'
  },
  {
    name: 'ECE Coordinator',
    email: 'coordinator@ece.edu',
    password: 'coord123',
    role: 'Coordinator',
    branch: 'ECE'
  },
  {
    name: 'Dr. John (CSE)',
    email: 'faculty@cse.edu',
    password: 'faculty123',
    role: 'Faculty',
    branch: 'CSE'
  },
  {
    name: 'Dr. Smith (ECE)',
    email: 'faculty@ece.edu',
    password: 'faculty123',
    role: 'Faculty',
    branch: 'ECE'
  },
  {
    name: 'Dr. Patel (EEE)',
    email: 'faculty@eee.edu',
    password: 'faculty123',
    role: 'Faculty',
    branch: 'EEE'
  },
  {
    name: 'Dr. Kumar (IT)',
    email: 'faculty@it.edu',
    password: 'faculty123',
    role: 'Faculty',
    branch: 'IT'
  },
  {
    name: 'Dr. Singh (AI&ML)',
    email: 'faculty@aiml.edu',
    password: 'faculty123',
    role: 'Faculty',
    branch: 'AI&ML'
  }
];

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('Connected to MongoDB');

    // Clear existing users
    await User.deleteMany({});
    console.log('Cleared existing users');

    // Create users with model middleware so passwords are hashed correctly
    for (const userData of users) {
      const user = new User(userData);
      await user.save();
    }
    console.log(`${users.length} users created successfully`);

    console.log('\n=== Demo Users ===');
    console.log('Admin: admin@college.edu / admin123');
    console.log('Faculty (CSE): faculty@cse.edu / faculty123');
    console.log('Faculty (ECE): faculty@ece.edu / faculty123');
    console.log('Faculty (EEE): faculty@eee.edu / faculty123');
    console.log('Faculty (IT): faculty@it.edu / faculty123');
    console.log('Faculty (AI&ML): faculty@aiml.edu / faculty123');

    mongoose.connection.close();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
