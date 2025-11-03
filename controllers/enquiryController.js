import { Enquiry } from "../models/Enquiry.js";


// Public API - anyone can submit enquiry
export const createEnquiry = async (req, res) => {
  try {
    const { name, email, course_interest } = req.body;

    if (!name || !email || !course_interest) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newEnquiry = await Enquiry.create({ name, email, course_interest });
    res.status(201).json({ message: "Enquiry submitted successfully", enquiry: newEnquiry });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};


export const claimEnquiry = async (req, res) => {
  try {
    const enquiryId = req.params.id;
    const employeeId = req.user.id; // from token

    const enquiry = await Enquiry.findByPk(enquiryId);
    if (!enquiry) {
      return res.status(404).json({ message: "Enquiry not found" });
    }

    if (enquiry.claimed_by) {
      return res.status(400).json({ message: "Enquiry already claimed by someone else" });
    }

    enquiry.claimed_by = employeeId;
    await enquiry.save();

    res.json({ message: "Enquiry claimed successfully", enquiry });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
