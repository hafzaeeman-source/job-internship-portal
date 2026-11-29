
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function Jobs() {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [editingId, setEditingId] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedType, setSelectedType] = useState("All");

    const [editData, setEditData] = useState({
        title: "",
        company: "",
        location: "",
        type: "Full-time",
        salary: "",
        description: "",
        email: ""
    });

    // Fetch jobs
    const fetchJobs = async () => {
        try {
            setLoading(true);
            const response = await API.get("/jobs");
            setJobs(response.data);
            setError("");
        } catch (err) {
            setError("Unable to load jobs. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchJobs();
    }, []);

    // Edit job
    const handleEdit = (job) => {
        setEditingId(job._id);

        setEditData({
            title: job.title,
            company: job.company,
            location: job.location,
            type: job.type,
            salary: job.salary || "",
            description: job.description,
            email: job.email
        });
    };

    // Handle form changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setEditData((previousData) => ({
            ...previousData,
            [name]: value
        }));
    };

    // Update job
    const handleUpdate = async (e) => {
        e.preventDefault();

        try {
            await API.put(`/jobs/${editingId}`, editData);
            setEditingId(null);
            await fetchJobs();
            alert("Job updated successfully!");
        } catch (err) {
            setError("Unable to update this job.");
        }
    };

    // Cancel editing
    const handleCancel = () => {
        setEditingId(null);
    };

    // Delete job
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this job?"
        );

        if (!confirmDelete) return;

        try {
            await API.delete(`/jobs/${id}`);

            setJobs((previousJobs) =>
                previousJobs.filter((job) => job._id !== id)
            );
        } catch (err) {
            setError("Unable to delete this job.");
        }
    };

    // Search and filter
    const filteredJobs = jobs.filter((job) => {
        const search = searchTerm.toLowerCase();

        const matchesSearch =
            job.title.toLowerCase().includes(search) ||
            job.company.toLowerCase().includes(search);

        const matchesType =
            selectedType === "All" || job.type === selectedType;

        return matchesSearch && matchesType;
    });

    return (
        <main className="jobs-page">

            <section className="page-heading">
                <p className="tagline">EXPLORE OPPORTUNITIES</p>
                <h1>Find Your Next Opportunity</h1>
                <p>Discover jobs and internships to grow your career.</p>
            </section>

            <section className="job-list-section">

                <div className="jobs-heading-row">
                    <h2>Available Jobs</h2>

                    <button
                        onClick={fetchJobs}
                        className="refresh-button"
                    >
                        Refresh Jobs
                    </button>
                </div>

                <div className="search-filter-container">

                    <input
                        type="text"
                        placeholder="Search by job title or company..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="search-input"
                    />

                    <select
                        value={selectedType}
                        onChange={(e) => setSelectedType(e.target.value)}
                        className="filter-select"
                    >
                        <option value="All">All Job Types</option>
                        <option value="Full-time">Full-time</option>
                        <option value="Part-time">Part-time</option>
                        <option value="Internship">Internship</option>
                        <option value="Remote">Remote</option>
                    </select>

                </div>

                {loading && <p>Loading jobs...</p>}

                {error && <p className="error-message">{error}</p>}

                {!loading && !error && jobs.length === 0 && (
                    <p>No jobs available yet.</p>
                )}

                {!loading && !error &&
                    jobs.length > 0 && filteredJobs.length === 0 && (
                        <p>No matching jobs found.</p>
                    )
                }

                <div className="job-grid">

                    {filteredJobs.map((job) => (

                        <article className="job-card" key={job._id}>

                            {editingId === job._id ? (

                                <form
                                    onSubmit={handleUpdate}
                                    className="edit-form"
                                >

                                    <h3>Edit Job</h3>

                                    <label>Job Title</label>
                                    <input
                                        name="title"
                                        value={editData.title}
                                        onChange={handleChange}
                                        required
                                    />

                                    <label>Company</label>
                                    <input
                                        name="company"
                                        value={editData.company}
                                        onChange={handleChange}
                                        required
                                    />

                                    <label>Location</label>
                                    <input
                                        name="location"
                                        value={editData.location}
                                        onChange={handleChange}
                                        required
                                    />

                                    <label>Job Type</label>
                                    <select
                                        name="type"
                                        value={editData.type}
                                        onChange={handleChange}
                                    >
                                        <option value="Full-time">Full-time</option>
                                        <option value="Part-time">Part-time</option>
                                        <option value="Internship">Internship</option>
                                        <option value="Remote">Remote</option>
                                    </select>

                                    <label>Salary</label>
                                    <input
                                        name="salary"
                                        value={editData.salary}
                                        onChange={handleChange}
                                    />

                                    <label>Description</label>
                                    <textarea
                                        name="description"
                                        value={editData.description}
                                        onChange={handleChange}
                                        required
                                    />

                                    <label>Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={editData.email}
                                        onChange={handleChange}
                                        required
                                    />

                                    <div className="edit-actions">

                                        <button
                                            type="submit"
                                            className="save-button"
                                        >
                                            Save Changes
                                        </button>

                                        <button
                                            type="button"
                                            className="cancel-button"
                                            onClick={handleCancel}
                                        >
                                            Cancel
                                        </button>

                                    </div>

                                </form>

                            ) : (

                                <>
                                    <span className="job-type">
                                        {job.type}
                                    </span>

                                    <h3>{job.title}</h3>

                                    <p>
                                        <strong>Company:</strong> {job.company}
                                    </p>

                                    <p>
                                        <strong>Location:</strong> {job.location}
                                    </p>

                                    <p>
                                        <strong>Salary:</strong>{" "}
                                        {job.salary || "Not specified"}
                                    </p>

                                    <p className="job-description">
                                        {job.description}
                                    </p>

                                    <Link
                                        to={`/jobs/${job._id}`}
                                        className="view-details-button"
                                    >
                                        View Details
                                    </Link>

                                    <div className="edit-actions">

                                        <button
                                            className="edit-button"
                                            onClick={() => handleEdit(job)}
                                        >
                                            Edit Job
                                        </button>

                                        <button
                                            className="delete-button"
                                            onClick={() => handleDelete(job._id)}
                                        >
                                            Delete Job
                                        </button>

                                    </div>
                                </>

                            )}

                        </article>

                    ))}

                </div>

            </section>

        </main>
    );
}

export default Jobs;
