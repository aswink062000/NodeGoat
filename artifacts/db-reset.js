#!/usr/bin/env node

"use strict";

// This script initializes the database. You can set the environment variable
// before running it (default: development). ie:
// NODE_ENV=production node artifacts/db-reset.js

const { MongoClient } = require("mongodb");
const { db } = require("../config/config");

const USERS_TO_INSERT = [
    {
        "_id": 1,
        "userName": "admin",
        "firstName": "Node Goat",
        "lastName": "Admin",
        "password": process.env.ADMIN_PASSWORD,
        "isAdmin": true
    }, {
        "_id": 2,
        "userName": "user1",
        "firstName": "John",
        "lastName": "Doe",
        "benefitStartDate": "2030-01-10",
        "password": process.env.USER1_PASSWORD
    }, {
        "_id": 3,
        "userName": "user2",
        "firstName": "Will",
        "lastName": "Smith",
        "benefitStartDate": "2025-11-30",
        "password": process.env.USER2_PASSWORD
    }
];

const tryDropCollection = (db, name) => {
    return new Promise((resolve, reject) => {
        db.dropCollection(name, (err, data) => {
            if (!err) {
                console.log(`Dropped collection: ${name}`);
            }
            resolve(undefined);
        });
    });
};

const parseResponse = (err, res, comm) => {
    if (err) {
        console.log("ERROR:");
        console.log(comm);
        console.log(JSON.stringify(err));
        process.exit(1);
    }
};

const main = async () => {
    const client = new MongoClient(db);
    await client.connect();
    const db = client.db();
    for (const user of USERS_TO_INSERT) {
        try {
            await db.collection('users').insertOne(user);
        } catch (err) {
            console.log(`Error inserting user: ${JSON.stringify(user)}`);
            console.log(JSON.stringify(err));
        }
    }
    await tryDropCollection(db, 'users');
    await client.close();
};

main().catch(err => {
    console.log("ERROR:");
    console.log(JSON.stringify(err));
    process.exit(1);
});