const {post} = require("../models");

class PostRepository {
    create(data){
        return post.create(data);
    }

    findAll(){
        return post.findAll();
    }

    findById(id){
        return post.findByPk(id);
    }

    findByUserId(id){
        return post.findAll({where:{userid:id}});
    }

    update(id,data){
        return post.update(data,{where:{id:id}});
    }

    delete(id){
        return post.destroy({where:{id:id}});
    }
}

module.exports = new PostRepository();
