const postRepository = require("../repositories/post.repository");

class PostService {
    create(data){
        return postRepository.create(data);
    }

    findAll(){
        return postRepository.findAll();
    }

    findById(id){
        return postRepository.findById(id);
    }

    findByUserId(id){
        return postRepository.findByUserId(id);
    }

    update(id,data){
        return postRepository.update(id,data);
    }

    delete(id){
        return postRepository.delete(id);
    }
}

module.exports = new PostService();