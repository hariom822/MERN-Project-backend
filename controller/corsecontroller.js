const Course = require("../model/corsemodel");

exports.addCourse = async (req, res) => {
  try {
    console.log(req.body);
    const course = await Course.create(req.body);
    
    res.status(201).json(course);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.allCourse = async (req, res) => {
  try {
    const courses = await Course.find().populate("skill");
    res.status(200).json(courses);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.oneCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course)
      return res.status(404).json({ error: "Course not found" });

    res.status(200).json(course);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


exports.updateCourse = async (req, res) => {
  try {
    const { id } = req.params; // 👈 yahan fix

    const course = await Course.findByIdAndUpdate(
      id,
      req.body,
      { new: true }
    );

    if (!course) {
      return res.status(404).json({ error: "Course not found" });
    }

    res.status(200).json(course);
  } catch (error) {
    console.error(error);
    res.status(400).json({ error: error.message });
  }
};


exports.deleteCourse = async (req, res) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);
    if (!course)
      return res.status(404).json({ error: "Course not found" });

    res.status(200).json({ message: "Course deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
