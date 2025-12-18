const {user} = require("../models");

class UserRepository {
  create(data) {
    return user.create(data);
  }

  findAll() {
    return user.findAll();
  }

  findById(id) {
    return user.findByPk(id);
  }

  update(id, data) {
    return user.update(data, { where: { id: id } });
  }

  delete(id) {
    return user.destroy({ where: { id: id } });
  }
}

module.exports = new UserRepository();
