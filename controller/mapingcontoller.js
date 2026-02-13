const mappingModel = require("../model/mapingmodel");
exports.addmapping = async (req, res) => {
  try {
    const newMapping = new mappingModel(req.body);
    const savedMapping = await newMapping.save();
    res.status(201).json(savedMapping);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.allmapping = async (req, res) => {
  try {
    const allMappings = await mappingModel.find().populate("course").populate("skill");
    res.json(allMappings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
exports.onemapping = async (req, res) => {
  try {
    const oneMapping = await mappingModel.findById(req.params.id).populate("course").populate("skill");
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
    const deletedMapping = await mappingModel.findByIdAndDelete(req.params.id);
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
    const updatedMapping = await mappingModel.findByIdAndUpdate(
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