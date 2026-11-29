
const Job = require("../models/Job");

const sampleJobs = [
    {
        title: "Frontend Developer Intern",
        company: "Tech Solutions",
        location: "Remote",
        type: "Internship",
        salary: "15000 PKR/month",
        description: "Learn frontend development and work with HTML, CSS and JavaScript.",
        email: "hr@techsolutions.example"
    },
    {
        title: "Junior MERN Stack Developer",
        company: "Digital Vision",
        location: "Lahore, Pakistan",
        type: "Full-time",
        salary: "45000 PKR/month",
        description: "Work on web applications using React, Node.js, Express and MongoDB.",
        email: "jobs@digitalvision.example"
    },
    {
        title: "Data Entry Assistant",
        company: "Smart Office",
        location: "Remote",
        type: "Part-time",
        salary: "20000 PKR/month",
        description: "Maintain records, update spreadsheets and organize digital data.",
        email: "hr@smartoffice.example"
    },
    {
        title: "Web Development Intern",
        company: "Code Craft",
        location: "Islamabad, Pakistan",
        type: "Internship",
        salary: "10000 PKR/month",
        description: "Assist the development team with website development and testing.",
        email: "careers@codecraft.example"
    },
    {
        title: "Customer Support Executive",
        company: "Connect Hub",
        location: "Remote",
        type: "Full-time",
        salary: "35000 PKR/month",
        description: "Respond to customer questions and provide support through online channels.",
        email: "support@connecthub.example"
    }
];

const seedJobs = async () => {
    try {
        for (const job of sampleJobs) {
            await Job.updateOne(
                {
                    title: job.title,
                    company: job.company
                },
                {
                    $setOnInsert: job
                },
                {
                    upsert: true
                }
            );
        }

        console.log("Sample jobs added successfully");
    } catch (error) {
        console.error("Sample jobs error:", error.message);
    }
};

module.exports = seedJobs;
