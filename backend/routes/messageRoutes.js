const express = require("express");
const router = express.Router();
const Message = require("../models/Message");

router.get("/:sender/:receiver", async (req, res) => {
  const { sender, receiver } = req.params;

  const messages = await Message.find({
    $or: [
      { sender, receiver },
      { sender: receiver, receiver: sender }
    ]
  }).sort({ timestamp: 1 });

  res.json(messages);
});

module.exports = router;
