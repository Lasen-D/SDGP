import React, { useRef, useState } from "react";
import "./ReportPage.css";
import volunteeringReport from "../assets/volunteeringRepot.jpeg";

const ReportPage = () => {
    const [form, setForm] = useState({
        type: "",
        location: "",
        description: "",
    });
    const [files, setFiles] = useState([]);
    const fileInputRef = useRef(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleFiles = (fileList) => {
        const arr = Array.from(fileList);
        setFiles(arr);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        if (e.dataTransfer.files?.length) {
            handleFiles(e.dataTransfer.files);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("FORM", form);
        console.log("FILES", files);
    };

    return (
        <div className="report-root">
            <div className="report-card">
                {/* Left illustration */}
                <section className="report-illustration">
                    <img
                        src={volunteeringReport}
                        alt="People volunteering and cleaning a beach"
                    />
                </section>

                {/* Right form */}
                <section className="report-form">
                    <div className="report-hero">
                        <h1>Make a difference</h1>
                        <p>
                            Report a volunteering opportunity or a community issue and help
                            your community thrive.
                        </p>
                    </div>

                    <h2 className="report-section-title">Submit a Report</h2>

                    <form className="report-form-body" onSubmit={handleSubmit}>
                        {/* Type of report */}
                        <label className="field">
                            <span className="field-label">Type of report</span>
                            <div className="field-control">
                                <select
                                    name="type"
                                    value={form.type}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Select type</option>
                                    <option value="volunteering">Volunteering opportunity</option>
                                    <option value="cleanup">Cleanup needed</option>
                                    <option value="safety">Safety issue</option>
                                    <option value="event">Community event</option>
                                    <option value="other">Other</option>
                                </select>
                                <span className="field-chevron">▾</span>
                            </div>
                        </label>

                        {/* Location */}
                        <label className="field">
                            <span className="field-label">Location</span>
                            <div className="field-row">
                                <div className="field-control field-grow">
                                    <input
                                        type="text"
                                        name="location"
                                        placeholder="Use a map or auto-location for precise coordination"
                                        value={form.location}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <button
                                    type="button"
                                    className="icon-button"
                                    title="Use current location"
                                >
                                    📍
                                </button>
                                <button
                                    type="button"
                                    className="icon-button"
                                    title="Pick from map"
                                >
                                    🌐
                                </button>
                            </div>
                        </label>

                        {/* Description */}
                        <label className="field">
                            <span className="field-label">Description</span>
                            <div className="field-control">
                <textarea
                    name="description"
                    rows={5}
                    placeholder="Share more details about this opportunity or issue. What makes it important?"
                    value={form.description}
                    onChange={handleChange}
                    required
                />
                            </div>
                        </label>

                        {/* Photo / Videos */}
                        <div className="field">
                            <span className="field-label">Photo / Videos</span>
                            <div
                                className="upload-area"
                                onClick={() => fileInputRef.current?.click()}
                                onDragOver={(e) => e.preventDefault()}
                                onDrop={handleDrop}
                            >
                                <div className="upload-icon">⬆️</div>
                                <p>Click to upload or drag and drop</p>
                                {files.length > 0 && (
                                    <p className="upload-files">
                                        {files.length} file{files.length > 1 ? "s" : ""} selected
                                    </p>
                                )}
                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    multiple
                                    onChange={(e) => handleFiles(e.target.files)}
                                />
                            </div>
                        </div>

                        <div className="submit-row">
                            <button type="submit" className="submit-button">
                                Submit
                            </button>
                        </div>
                    </form>
                </section>
            </div>
        </div>
    );
};

export default ReportPage;