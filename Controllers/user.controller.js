const UserService = require("../Services/user.service");

exports.createuser = async (req, res) => {
  try {
    const user = await UserService.createuser(req.body);
    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.findall = async (req, res) => {
  try {
    const users = await UserService.findall();
    console.log(users);

    res.status(200).json(users);
  } catch (error) {
    console.error("SEQUELIZE ERROR:", error); // <--- Add this
    res.status(500).json({ error: error.message });
  }
};

exports.findbyid = async (req, res) => {
  try {
    const user = await UserService.findbyid(req.params.id);
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const user = await UserService.update(req.params.id, req.body);
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.delete = async (req, res) => {
  try {
    const user = await UserService.delete(req.params.id);
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
