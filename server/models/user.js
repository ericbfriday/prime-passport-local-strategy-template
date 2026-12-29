var mongoose = require('mongoose');
var Schema = mongoose.Schema;
var bcrypt = require('bcrypt');
var SALT_WORK_FACTOR = 10;

// Mongoose Schema
var UserSchema = new Schema({
    username: {type: String, required: true, index: {unique: true}},
    password: {type: String, required: true}
});

// Called before adding a new user to the DB. Encrypts password.
UserSchema.pre('save', async function() {
    var user = this;

    if(!user.isModified('password')) {
      return;
    }

    //IF WE WERE TO CONSOLE LOG RIGHT MEOW, user.password would be the original plain text password
    user.password = await bcrypt.hash(user.password, SALT_WORK_FACTOR);
});

// Used by login methods to compare login form password to DB password
UserSchema.methods.comparePassword = function(candidatePassword, callback) {
    // 'this' here refers to this instance of the User model
    bcrypt.compare(candidatePassword, this.password, function(err, isMatch) {
        if(err) {
          return callback(err);
        }

        callback(null, isMatch);
    });
};


module.exports = mongoose.model('User', UserSchema);
