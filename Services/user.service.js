const UserRepository = require("../repositories/user.repository");


class UserService {
    createuser(data){
        return UserRepository.create(data);
    }

    findall(){
        return UserRepository.findAll();
    }

    findbyid(id){
        return UserRepository.findById(id);
    }

    update(id,data){
        return UserRepository.update(id,data);
    }

    delete(id){
        return UserRepository.delete(id);
    }

}

module.exports = new UserService();