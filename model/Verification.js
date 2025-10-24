const { model, Schema } = require("mongoose");

const VerificationSchema = new Schema({
    user: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    documentType: {
        type: String,
        required: true,
        enum: ['passport', 'national_id', 'drivers_license', 'other']
    },
    documentPath: {
        type: String,
        required: true
    },
    status: {
        type: String,
        required: true,
        enum: ['pending', 'approved', 'rejected'],
        default: 'pending'
    },
    adminNotes: {
        type: String,
        required: false
    },
    reviewedBy: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: false
    },
    reviewedAt: {
        type: Date,
        required: false
    }
}, {
    timestamps: true
});

module.exports = Verification = model("Verification", VerificationSchema);
