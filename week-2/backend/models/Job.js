
const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },
        company: {
            type: String,
            required: true,
            trim: true
        },
        location: {
            type: String,
            required: true
        },
        type: {
            type: String,
            required: true,
            enum: ["Full-time", "Part-time", "Internship", "Remote"]
        },
        salary: {
            type: String,
            default: "Not specified"
        },
        description: {
            type: String,
            required: true
        },
        email: {
            type: String,
            required: true
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Job", jobSchema);
