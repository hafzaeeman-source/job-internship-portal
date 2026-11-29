
const Job = require("../models/Job");

// Get all jobs
const getJobs = async (req, res, next) => {
    try {
        const jobs = await Job.find().sort({ createdAt: -1 });
        res.status(200).json(jobs);
    } catch (error) {
        next(error);
    }
};

// Get one job
const getJobById = async (req, res, next) => {
    try {
        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({ message: "Job not found" });
        }

        res.status(200).json(job);
    } catch (error) {
        next(error);
    }
};

// Create a job
const createJob = async (req, res, next) => {
    try {
        const { title, company, location, type, salary, description, email } = req.body;

        const job = await Job.create({
            title,
            company,
            location,
            type,
            salary,
            description,
            email
        });

        res.status(201).json({
            message: "Job created successfully",
            job
        });
    } catch (error) {
        next(error);
    }
};

// Update a job
const updateJob = async (req, res, next) => {
    try {
        const job = await Job.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!job) {
            return res.status(404).json({ message: "Job not found" });
        }

        res.status(200).json({
            message: "Job updated successfully",
            job
        });
    } catch (error) {
        next(error);
    }
};

// Delete a job
const deleteJob = async (req, res, next) => {
    try {
        const job = await Job.findByIdAndDelete(req.params.id);

        if (!job) {
            return res.status(404).json({ message: "Job not found" });
        }

        res.status(200).json({ message: "Job deleted successfully" });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getJobs,
    getJobById,
    createJob,
    updateJob,
    deleteJob
};
