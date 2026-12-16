
require('dotenv').config();

const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const crypto = require('crypto');

const Society = require('../src/modules/society/society.model');
const User = require('../src/modules/user/user.model');
const Flat = require('../src/modules/flat/flat.model');

const SOCIETY_ID = '6b1e2794e7148b473b6154f0';

const generatePassword = () => {
    return crypto.randomBytes(12).toString('base64url');
};

const runSeed = async () => {
    let session;

    try {
        if (!process.env.MONGODB_URI) {
            throw new Error('MONGODB_URI is missing from .env');
        }

        await mongoose.connect(process.env.MONGODB_URI, {
            dbName: 'mera_ghar'
        });

        console.log('MongoDB connected.');

        // Ensure the indexes declared in the models exist.
        await Promise.all([
            User.createIndexes(),
            Flat.createIndexes()
        ]);

        const society = await Society.findById(SOCIETY_ID);

        if (!society) {
            throw new Error('Royal Heights society was not found.');
        }

        if (society.adminId) {
            throw new Error('This society already has an Admin assigned.');
        }

        const emails = [
            'amit.admin143@gmail.com',
            'shivam123@gmail.com',
            'rahul.guard123@gmail.com'
        ];

        const existingUser = await User.findOne({
            email: { $in: emails }
        });

        if (existingUser) {
            throw new Error(
                `An account with email ${existingUser.email} already exists.`
            );
        }

        const existingFlat = await Flat.findOne({
            societyId: SOCIETY_ID
        });

        if (existingFlat) {
            throw new Error(
                'Flats already exist in this society. Stopping to avoid duplicates.'
            );
        }

        // Generate temporary passwords.
        const passwords = {
            admin: generatePassword(),
            flatOwner: generatePassword(),
            guard: generatePassword()
        };

        const [adminHash, ownerHash, guardHash] = await Promise.all([
            bcrypt.hash(passwords.admin, 12),
            bcrypt.hash(passwords.flatOwner, 12),
            bcrypt.hash(passwords.guard, 12)
        ]);

        session = await mongoose.startSession();

        let createdFlatOwner;
        let createdGuard;
        let selectedFlat;

        await session.withTransaction(async () => {

            // 1. Create Admin.
            const [admin] = await User.create([{
                name: 'Amit Sharma',
                email: 'amit.admin143@gmail.com',
                mobileNumber: '9000000001',
                password: adminHash,
                role: 'admin',
                societyId: SOCIETY_ID
            }], { session });

            // Link Admin to Royal Heights.
            await Society.updateOne(
                { _id: SOCIETY_ID },
                { $set: { adminId: admin._id } },
                { session }
            );

            // 2. Create 40 flats: 10 in each block.
            const blocks = ['01', '02', '03', '04'];
            const flatDocuments = [];

            for (const block of blocks) {
                for (let number = 101; number <= 110; number++) {
                    let bhkType;

                    // Guarantee one 3BHK in Block A.
                    if (block === '01' && number === 101) {
                        bhkType = '3BHK';
                    } else {
                        const types = [
                            '1BHK',
                            '2BHK',
                            '3BHK',
                            '4BHK'
                        ];

                        bhkType = types[
                            crypto.randomInt(0, types.length)
                        ];
                    }

                    flatDocuments.push({
                        societyId: SOCIETY_ID,
                        ownerId: null,
                        blockNumber: block,
                        flatNumber: String(number),
                        bhkType,
                        status: 'vacant'
                    });
                }
            }

            const createdFlats = await Flat.insertMany(
                flatDocuments,
                { session }
            );

            // 3. Find the guaranteed vacant 3BHK in Block A.
            selectedFlat = createdFlats.find(
                flat =>
                    flat.blockNumber === '01' &&
                    flat.flatNumber === '101' &&
                    flat.bhkType === '3BHK'
            );

            if (!selectedFlat) {
                throw new Error('Could not find the required 3BHK flat.');
            }

            // 4. Create FlatOwner.
            [createdFlatOwner] = await User.create([{
                name: 'Shivam Pratap',
                email: 'shivam123@gmail.com',
                mobileNumber: '7324866094',
                password: ownerHash,
                role: 'flatOwner',
                societyId: SOCIETY_ID
            }], { session });

            // Assign the selected flat to the FlatOwner.
            const assignment = await Flat.updateOne(
                {
                    _id: selectedFlat._id,
                    societyId: SOCIETY_ID,
                    status: 'vacant',
                    ownerId: null
                },
                {
                    $set: {
                        ownerId: createdFlatOwner._id,
                        status: 'occupied'
                    }
                },
                { session }
            );

            if (assignment.modifiedCount !== 1) {
                throw new Error('Could not assign the flat to Shivam.');
            }

            // 5. Create Guard.
            [createdGuard] = await User.create([{
                name: 'Rahul Kumar',
                email: 'rahul.guard123@gmail.com',
                mobileNumber: '9876543210',
                password: guardHash,
                role: 'guard',
                societyId: SOCIETY_ID,
                employeeId: 'RH-G001',
                shiftTime: 'Morning (6 AM - 2 PM)',
                experienceYears: 3,
                address: 'House 25, Vaishali Nagar, Jaipur, Rajasthan',
                joinedAt: new Date()
            }], { session });

        });

        console.log('\n======================================');
        console.log('ROYAL HEIGHTS SETUP SUCCESSFUL');
        console.log('======================================');

        console.log('\nADMIN');
        console.log('Name: Amit Sharma');
        console.log('Email: amit.admin143@gmail.com');
        console.log('Mobile: 9000000001');
        console.log('Password:', passwords.admin);

        console.log('\nFLAT OWNER');
        console.log('Name: Shivam Pratap');
        console.log('Email: shivam123@gmail.com');
        console.log('Mobile: 7324866094');
        console.log('Password:', passwords.flatOwner);

        console.log('\nAssigned Flat');
        console.log('Block: A (01)');
        console.log('Flat Number: 101');
        console.log('BHK: 3BHK');

        console.log('\nGUARD');
        console.log('Name: Rahul Kumar');
        console.log('Email: rahul.guard123@gmail.com');
        console.log('Mobile: 9876543210');
        console.log('Employee ID: RH-G001');
        console.log('Shift: Morning (6 AM - 2 PM)');
        console.log('Experience: 3 years');
        console.log('Password:', passwords.guard);

        console.log('\nFLATS CREATED: 40');
        console.log('Admin, FlatOwner and Guard created.');
        console.log('Family Members: 0');
        console.log('Vehicles: 0');
        console.log('Domestic Staff: 0');

        console.log('\nSave these temporary passwords securely.');

    } catch (error) {
        console.error('\nSETUP FAILED:', error.message);
        process.exitCode = 1;
    } finally {
        if (session) {
            await session.endSession();
        }

        await mongoose.disconnect();
    }
};

runSeed();
