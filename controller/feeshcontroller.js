const feeshmodel = require("../model/feeshmodel")

exports.addfeesh = async (req, res) => {
  try {
    const {
      student,
      courseprice,
      amountpaid,
      paymenttype,
      paymentmode,
      duedate
    } = req.body;

    if (!student || !courseprice) {
      return res.status(400).json({ error: "Student and Course Price required" });
    }

    const payment = await feeshmodel.create({
      student,
      courseprice,
      amountpaid: amountpaid || 0,
      paymenttype,
      paymentmode,
      duedate
    });

    res.status(201).json(payment);

  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.allfeesh = async (req, res) => {
    try {
        const allfeesh = await feeshmodel.find()
  .populate({
    path: "student",
    populate: [
      {
        path: "visitorId",
        model: "visitor"
      },
      {
        path: "course",
        model: "course"
      },
      {
        path: "batch",
        model: "batch"
      }
    ]
  });
        return res.status(200).json(allfeesh);
    } 
    catch (error) {
        res.status(400).json({ error: error.message });
    }
};
exports.onefeesh = async (req, res) => {
    try {
        const { id } = req.params;
        const feeshData = await feeshmodel.findById(id).populate("batch").populate("tutor");
        return res.status(200).json(feeshData);
    }
    catch (error) {
        res.status(400).json({ error: error.message });
    }
};
exports.deletefeesh = async (req, res) => {
    try {
        const { id } = req.params;
        const feeshDelete = await feeshmodel.findOneAndDelete(id);
        return res.status(200).json(feeshDelete);
    }
    catch (error) {
        res.status(400).json({ error: error.message });
    }
};
exports.updatefeesh = async (req, res) => {
    try {
        const { id } = req.params;
        const data = req.body;
        console.log(">>>update data", data);
        const feeshUpdate = await feeshmodel.findByIdAndUpdate(id, data, { new: true });
        if (!feeshUpdate) {
            return res.status(404).json({ message: "feesh not found" });
        }
        res.status(200).json(feeshUpdate);
    }
    catch (error) {
        res.status(400).json({ error: error.message });
    }
};
