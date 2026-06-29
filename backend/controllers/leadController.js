import Lead from "../models/Lead.js";

const allowedStatuses = [
  "New Lead",
  "Contacted",
  "Demo Scheduled",
  "Follow-up Required",
  "Converted",
  "Rejected",
];

export const createLead = async (req, res) => {
  try {
    const { name, email, phone, companyName, category, service, message } =
      req.body;

    if (!name || !email || !phone || !companyName || !category || !service) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields.",
      });
    }

    const cleanedName = String(name).trim();
    const cleanedEmail = String(email).trim().toLowerCase();
    const cleanedPhone = String(phone).replace(/\D/g, "");
    const cleanedCompany = String(companyName).trim();
    const cleanedCategory = String(category).trim();
    const cleanedService = String(service).trim();
    const cleanedMessage = String(message || "").trim();

    if (cleanedName.length < 2) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid name.",
      });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanedEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    if (!/^[0-9]{10}$/.test(cleanedPhone)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid 10-digit phone number.",
      });
    }

    if (cleanedCompany.length < 2) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid company name.",
      });
    }

    const existingLead = await Lead.findOne({
      $or: [{ email: cleanedEmail }, { phone: cleanedPhone }],
    });

    if (existingLead) {
      const duplicateField =
        existingLead.email === cleanedEmail ? "email" : "phone number";

      return res.status(409).json({
        success: false,
        message: `A demo request with this ${duplicateField} already exists. Our team will contact you soon.`,
      });
    }

    const lead = await Lead.create({
      name: cleanedName,
      email: cleanedEmail,
      phone: cleanedPhone,
      companyName: cleanedCompany,
      category: cleanedCategory,
      service: cleanedService,
      message: cleanedMessage,
    });

    return res.status(201).json({
      success: true,
      message: "Thank you! Your demo request has been submitted.",
      lead,
    });
  } catch (error) {
    console.error("Create lead error:", error.message);

    if (error.code === 11000) {
      const duplicateKey = Object.keys(error.keyValue || {})[0] || "details";

      return res.status(409).json({
        success: false,
        message: `A demo request with this ${duplicateKey} already exists. Our team will contact you soon.`,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to submit demo request. Please try again later.",
    });
  }
};

export const getLeads = async (req, res) => {
  try {
    const leads = await Lead.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: leads.length,
      leads,
    });
  } catch (error) {
    console.error("Fetch leads error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch leads. Please try again later.",
    });
  }
};

export const updateLeadStatus = async (req, res) => {
  try {
    const { status, notes } = req.body;

    const updateData = {};

    if (status) {
      if (!allowedStatuses.includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid lead status selected.",
        });
      }

      updateData.status = status;
    }

    if (notes !== undefined) {
      updateData.notes = String(notes).trim();
    }

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please provide status or notes to update.",
      });
    }

    const lead = await Lead.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: "Lead not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Lead updated successfully.",
      lead,
    });
  } catch (error) {
    console.error("Update lead error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to update lead. Please try again later.",
    });
  }
};

export const deleteLead = async (req, res) => {
  try {
    const lead = await Lead.findByIdAndDelete(req.params.id);

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: "Lead not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Lead deleted successfully.",
    });
  } catch (error) {
    console.error("Delete lead error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to delete lead. Please try again later.",
    });
  }
};
