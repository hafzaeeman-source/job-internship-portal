
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function PostJob() {
    const navigate = useNavigate();

    const [isAuthorized, setIsAuthorized] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [formData, setFormData] = useState({
        title: "",
        company: "",
        location: "",
        type: "Internship",
        salary: "",
        email: "",
        description: ""
    });

    // Check whether user is logged in
    useEffect(() => {
        const token = localStorage.getItem("token");

        if (!token) {
            alert("Please login first to post a job.");
            navigate("/login");
        } else {
            setIsAuthorized(true);
        }
    }, [navigate]);

    // Update form values
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    // Submit job
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!localStorage.getItem("token")) {
            navigate("/login");
            return;
        }

        try {
            setLoading(true);
            setError("");

            await API.post("/jobs", formData);

            alert("Job posted successfully!");

            setFormData({
                title: "",
                company: "",
                location: "",
                type: "Internship",
                salary: "",
                email: "",
                description: ""
            });

            navigate("/jobs");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to post job. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    if (!isAuthorized) {
        return <p>Checking login...</p>;
    }

    return (
        <div className="post-job-page">
            <div className="post-job-card">

                <h1>Post a Job</h1>
                <p className="tagline">
                    Find the right candidate for your opportunity.
                </p>

                <form className="job-form" onSubmit={handleSubmit}>

                    <input
                        type="text"
                        name="title"
                        placeholder="Job Title"
                        value={formData.title}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        name="company"
                        placeholder="Company Name"
                        value={formData.company}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        name="location"
                        placeholder="Job Location"
                        value={formData.location}
                        onChange={handleChange}
                        required
                    />

                    <select
                        name="type"
                        value={formData.type}
                        onChange={handleChange}
                        required
                    >
                        <option value="Internship">Internship</option>
                        <option value="Full-time">Full-time</option>
                        <option value="Part-time">Part-time</option>
                        <option value="Remote">Remote</option>
                    </select>

                    <input
                        type="text"
                        name="salary"
                        placeholder="Salary (e.g. 30,000 PKR)"
                        value={formData.salary}
                        onChange={handleChange}
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Contact Email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />

                    <textarea
                        name="description"
                        placeholder="Job Description"
                        value={formData.description}
                        onChange={handleChange}
                        rows="6"
                        required
                    />

                    {error && (
                        <p className="error-message">{error}</p>
                    )}

                    <button
                        type="submit"
                        className="primary-button"
                        disabled={loading}
                    >
                        {loading ? "Posting..." : "Post Job"}
                    </button>

                </form>
            </div>
        </div>
    );
}

export default PostJob;
