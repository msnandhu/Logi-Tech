const mongoose = require('mongoose');

const LoadSchema = new mongoose.Schema({
    shipper: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    origin: {
        address: String,
        coordinates: {
            type: [Number], // [longitude, latitude]
            index: '2dsphere'
        }
    },
    destination: {
        address: String,
        coordinates: {
            type: [Number], // [longitude, latitude]
            index: '2dsphere'
        }
    },
    weight: { type: Number, required: true }, // lbs
    goodsType: { type: String },
    price: { type: Number },
    status: { type: String, enum: ['open', 'bidding', 'assigned', 'in_transit', 'delivered'], default: 'open' },
    assignedDriver: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    pickupDate: { type: Date },
    deliveryDate: { type: Date }
}, { timestamps: true });

module.exports = mongoose.model('Load', LoadSchema);
