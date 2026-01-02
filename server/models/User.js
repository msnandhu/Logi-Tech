const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['shipper', 'driver', 'admin'], default: 'shipper' },
    phone: { type: String },
    // Driver specific fields
    truckType: { type: String },
    capacity: { type: Number }, // in lbs
    currentLocation: {
        type: { type: String, default: 'Point' },
        coordinates: [Number] // [longitude, latitude]
    },
    isAvailable: { type: Boolean, default: false },
    homeBase: {
        address: String,
        coordinates: [Number]
    }
}, { timestamps: true });

UserSchema.index({ currentLocation: '2dsphere' });

module.exports = mongoose.model('User', UserSchema);
