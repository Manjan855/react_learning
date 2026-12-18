const Contact = require("../models/Contact");

// @desc    Create a new contact submission
// @route   POST /api/contact
const createContact = async (req, res) => {
  try {
    const { name, email, message } = req.body;
    const newContact = await Contact.create({ name, email, message });

    return res.status(201).json({
      success: true,
      message: "Message saved successfully.",
      data: newContact,
    });
  } catch (err) {
    if (err.name === "ValidationError") {
      const firstError = Object.values(err.errors)[0].message;
      return res.status(400).json({ success: false, message: firstError });
    }

    console.error("Create error:", err);
    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

// @desc    Get all contact submissions
// @route   GET /api/contact
const getContacts = async (req, res) => {
  try {
    const messages = await Contact.find().sort({ createdAt: -1 });
    return res.json({
      success: true,
      count: messages.length,
      data: messages,
    });
  } catch (err) {
    console.error("Get all error:", err);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch messages.",
    });
  }
};

// @desc    Get a single contact submission by ID
// @route   GET /api/contact/:id
const getContactById = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Contact message not found.",
      });
    }

    return res.json({
      success: true,
      data: contact,
    });
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid contact ID format.",
      });
    }

    console.error("Get by ID error:", err);
    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

// @desc    Update a contact submission by ID
// @route   PUT /api/contact/:id
// const updateContact = async (req, res) => {
//   try {
//     const { name, email, message } = req.body;

//     const updatedContact = await Contact.findByIdAndUpdate(
//       req.params.id,
//       { name, email, message },
//       {
//         new: true, // Return the updated document instead of the old one
//         runValidators: true, // Re-run Mongoose schema validation on update
//       },
//     );

//     if (!updatedContact) {
//       return res.status(404).json({
//         success: false,
//         message: "Contact message not found.",
//       });
//     }

//     return res.json({
//       success: true,
//       message: "Message updated successfully.",
//       data: updatedContact,
//     });
//   } catch (err) {
//     if (err.name === "ValidationError") {
//       const firstError = Object.values(err.errors)[0].message;
//       return res.status(400).json({ success: false, message: firstError });
//     }
//     if (err.name === "CastError") {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid contact ID format.",
//       });
//     }

//     console.error("Update error:", err);
//     return res.status(500).json({
//       success: false,
//       message: "Internal server error.",
//     });
//   }
// };

// @desc    Delete a contact submission by ID
// @route   DELETE /api/contact/:id
const deleteContact = async (req, res) => {
  try {
    const deletedContact = await Contact.findByIdAndDelete(req.params.id);

    if (!deletedContact) {
      return res.status(404).json({
        success: false,
        message: "Contact message not found.",
      });
    }

    return res.json({
      success: true,
      message: "Message deleted successfully.",
      data: deletedContact,
    });
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid contact ID format.",
      });
    }

    console.error("Delete error:", err);
    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

module.exports = {
  createContact,
  getContacts,
  getContactById,
  updateContact,
  deleteContact,
};
