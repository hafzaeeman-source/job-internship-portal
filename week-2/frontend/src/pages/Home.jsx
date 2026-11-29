
import { Link } from "react-router-dom";

function Home() {
    return (
        <main>
            <section className="hero">
                <div className="hero-content">
                    <p className="tagline">YOUR CAREER STARTS HERE</p>

                    <h1>
                        Find Your Dream Job
                        <span> Build Your Future</span>
                    </h1>

                    <p className="hero-description">
                        Explore job opportunities and internships.
                        Discover the right career opportunity for your skills.
                    </p>

                    <Link to="/jobs" className="primary-button">
                        Explore Jobs
                    </Link>
                </div>
            </section>

            <section className="features">
                <h2>Why CareerConnect?</h2>

                <div className="feature-grid">
                    <div className="feature-card">
                        <h3>Find Jobs</h3>
                        <p>Explore different job opportunities.</p>
                    </div>

                    <div className="feature-card">
                        <h3>Internships</h3>
                        <p>Find internships to gain practical experience.</p>
                    </div>

                    <div className="feature-card">
                        <h3>Build Your Career</h3>
                        <p>Take the next step towards your future.</p>
                    </div>
                </div>
            </section>
        </main>
    );
}

export default Home;
