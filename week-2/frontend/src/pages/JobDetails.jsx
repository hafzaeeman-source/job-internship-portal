
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import API from "../services/api";

function JobDetails() {
    const { id } = useParams();

    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchJob = async () => {
            try {
                const response = await API.get(`/jobs/${id}`);
                setJob(response.data);
                setError("");
            } catch (err) {
                setError("Unable to find this job.");
            } finally {
                setLoading(false);
            }
        };

        fetchJob();
    }, [id]);

    if (loading) {
        return (
            <main className="job-details-page">
                <p>Loading job details...</p>
            </main>
        );
    }

    if (error || !job) {
        return (
            <main className="job-details-page">
                <h2>Job Not Found</h2>
                <p>{error || "This job is no longer available."}</p>
                <Link to="/jobs" className="back-link">
                    Back to Jobs
                </Link>
            </main>
        );
    }

    return (
        <main className="job-details-page">

            <div className="job-details-card">

                <Link to="/jobs" className="back-link">
                    ← Back to Jobs
                </Link>

                <span className="job-type">
                    {job.type}
                </span>

                <h1>{job.title}</h1>

                <h3>{job.company}</h3>

                <div className="job-details-info">

                    <div>
                        <strong>Location</strong>
                        <p>{job.location}</p>
                    </div>

                    <div>
                        <strong>Salary</strong>
                        <p>{job.salary || "Not specified"}</p>
                    </div>

                    <div>
                        <strong>Job Type</strong>
                        <p>{job.type}</p>
                    </div>

                </div>

                <section className="details-description">
                    <h2>Job Description</h2>
                    <p>{job.description}</p>
                </section>

                <section className="details-contact">
                    <h2>Contact Information</h2>
                    <p>
                        <strong>Employer Email:</strong> {job.email}
                    </p>

                    <a
                        href={`mailto:${job.email}`}
                        className="apply-button"
                    >
                        Contact Employer
                    </a>
                </section>

            </div>

        </main>
    );
}

export default JobDetails;
