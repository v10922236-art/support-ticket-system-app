const express = require("express");
const Response = require("../models/Response");

const router = express.Router();

// Add Response
router.post("/responses", async (req, res) => {
  try {
    const response = new Response(req.body);
    await response.save();
    res.json(response);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get Responses for Ticket
router.get("/responses/:ticketId", async (req, res) => {
  try {
    const responses = await Response.find({
      ticketId: req.params.ticketId
    }).sort({ createdAt: 1 });

    res.json(responses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
