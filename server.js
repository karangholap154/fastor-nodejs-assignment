import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import { sequelize } from "./config/db.js";
import { Employee } from "./models/Employee.js";
import enquiryRoutes from "./routes/enquiryRoutes.js";
import { Enquiry } from "./models/Enquiry.js";



dotenv.config();
const app = express();

app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
  res.send("🚀 Fastor CRM API is running...");
});

// connect database
connectDB();

app.use("/api/auth", authRoutes);
app.use("/api/enquiry", enquiryRoutes);


// Sync models with DB (create tables if not exist)
sequelize.sync({ alter: true }).then(() => {
  console.log("✅ Database synced successfully!");
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
