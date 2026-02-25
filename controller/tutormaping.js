const totusmaping = require("../model/tutormapingmodel");

exports.addmapping = async (req, res) => {
  try {
    const newMapping = new totusmaping(req.body);
    const savedMapping = await newMapping.save();
    res.status(201).json(savedMapping);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


exports.allmapping = async (req, res) => {
  try {
    const allMappings = await totusmaping.find().populate("tutor").populate("batch");
    res.json(allMappings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
exports.onemapping = async (req, res) => {
  try {
    const oneMapping = await totusmaping.findById(req.params.id).populate("tutor").populate("batch");
    if (!oneMapping) {
      return res.status(404).json({ message: "Mapping not found" });
    }
    res.json(oneMapping);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deletemapping = async (req, res) => {
  try {
    const deletedMapping = await totusmaping.findByIdAndDelete(req.params.id);
    if (!deletedMapping) {
      return res.status(404).json({ message: "Mapping not found" });
    }
    res.json({ message: "Mapping deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updatemapping = async (req, res) => {
  try {
    const updatedMapping = await totusmaping.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updatedMapping) {
      return res.status(404).json({ message: "Mapping not found" });
    }
    res.json(updatedMapping);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};