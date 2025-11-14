import mongoose from 'mongoose';


const userSchema = mongoose.Schema({
    name: String,
    username: String,
    email: String
})

const userModel = mongoose.model('users', userSchema);

export default userModel;


