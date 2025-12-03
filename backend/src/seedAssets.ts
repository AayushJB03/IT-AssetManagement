// backend/src/seedAssets.ts

import mongoose from 'mongoose';
import Asset from './models/Asset';
import dotenv from 'dotenv';

dotenv.config();

const DB = process.env.DATABASE_URL as string;

const seedAssets = async () => {
  try {
    console.log("⏳ Connecting to MongoDB...");
    await mongoose.connect(DB);
    console.log("✅ Connected!");

    // Sample asset data
    const assets = [
      {
        assetID: "AST-001",
        serialNumber: "SN-DEL-5520-001",
        name: "Dell Latitude 5520 Laptop",
        category: "Laptop",
        status: "available",
        purchaseDate: new Date("2023-01-12"),
        cost: 85000,
        location: "Mumbai Office",
        department: "IT",
        warrantyEnd: new Date("2026-01-12"),
        currentOwner: "",
      },
      {
        assetID: "AST-002",
        serialNumber: "SN-HP-290-002",
        name: "HP Desktop Tower 290",
        category: "Desktop",
        status: "in-use",
        purchaseDate: new Date("2022-03-22"),
        cost: 54000,
        location: "Pune Office",
        department: "Finance",
        warrantyEnd: new Date("2025-03-22"),
        currentOwner: "Rohit Sharma",
      },
      {
        assetID: "AST-003",
        serialNumber: "SN-LN-THINK24-003",
        name: "Lenovo ThinkVision Monitor 24\"",
        category: "Monitor",
        status: "available",
        purchaseDate: new Date("2023-07-10"),
        cost: 12000,
        location: "Mumbai Office",
        department: "IT",
        warrantyEnd: new Date("2025-07-10"),
        currentOwner: "",
      },
      {
        assetID: "AST-004",
        serialNumber: "SN-CISCO-ROUTER-004",
        name: "Cisco RV345 Router",
        category: "Networking",
        status: "maintenance",
        purchaseDate: new Date("2021-09-10"),
        cost: 45000,
        location: "Server Room",
        department: "IT",
        warrantyEnd: new Date("2024-09-10"),
        currentOwner: "",
      },
      {
        assetID: "AST-005",
        serialNumber: "SN-APPLE-MBP-005",
        name: "MacBook Pro 14\" (M1)",
        category: "Laptop",
        status: "retired",
        purchaseDate: new Date("2020-11-05"),
        cost: 150000,
        location: "Mumbai Office",
        department: "Design",
        warrantyEnd: new Date("2023-11-05"),
        currentOwner: "Aayush Bhadbhade",
      }
    ];

    // Clear old data
    await Asset.deleteMany();
    console.log("🧹 Old assets removed.");

    // Insert new data
    await Asset.insertMany(assets);
    console.log("🎉 Sample assets inserted successfully!");

    mongoose.connection.close();
  } catch (err) {
    console.error("❌ Error seeding data:", err);
    mongoose.connection.close();
  }
};

seedAssets();
