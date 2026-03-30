import { useState, useEffect } from "react";
import { useInterview } from "../hooks/useInterview";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const { generateReport, loading, reports } = useInterview();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    jobDescription: "",
    selfDescription: "",
    resume: null,
  });

  const [charCount, setCharCount] = useState({
    jobDescription: 0,
    selfDescription: 0,
  });

  const [isDragging, setIsDragging] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setCharCount({
      jobDescription: formData.jobDescription.length,
      selfDescription: formData.selfDescription.length,
    });
  }, [formData.jobDescription, formData.selfDescription]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (file) => {
    if (file && file.type === "application/pdf") {
      setFormData((prev) => ({ ...prev, resume: file }));
    } else {
      alert("Only PDF files are accepted.");
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    handleFileChange(file);
  };

  const handleSubmit = async () => {
    if (
      !formData.jobDescription ||
      !formData.selfDescription ||
      !formData.resume
    ) {
      alert("Please fill in all fields and upload your resume.");
      return;
    }

    setSubmitted(true);

    const submissionData = new FormData();
    submissionData.append("jobDescription", formData.jobDescription);
    submissionData.append("selfDescription", formData.selfDescription);
    submissionData.append("resume", formData.resume);

    try {
      const data = await generateReport(submissionData);
      if (data?._id) {
        navigate(`/interview/${data._id}`);
      }
    } catch (error) {
      console.error("Submission failed:", error);
      setSubmitted(false);
    }
  };

  const handleReset = () => {
    setFormData({
      jobDescription: "",
      selfDescription: "",
      resume: null,
    });
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-[#0a0a0f] flex items-center justify-center">
        <h1 className="text-emerald-400 font-mono text-2xl animate-pulse">
          Analyzing your profile...
        </h1>
      </main>
    );
  }

  return (
    <div
      style={{ fontFamily: "'Georgia', serif" }}
      className="min-h-screen bg-[#0a0a0f] text-white relative overflow-hidden"
    >
      {/* Background UI Elements */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(#00ffcc11 1px, transparent 1px), linear-gradient(90deg, #00ffcc11 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      <div
        className="absolute top-[-80px] left-[-80px] w-[400px] h-[400px] rounded-full opacity-20"
        style={{
          background: "radial-gradient(circle, #00ffcc, transparent 70%)",
        }}
      />
      <div
        className="absolute bottom-[-80px] right-[-80px] w-[400px] h-[400px] rounded-full opacity-15"
        style={{
          background: "radial-gradient(circle, #7c3aed, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-3xl mx-auto px-6 py-16">
        <div className="mb-12 text-center">
          <span className="inline-block text-xs font-mono tracking-[0.3em] text-emerald-400 uppercase mb-4 border border-emerald-400/30 px-3 py-1 rounded-full">
            AI Interviewer
          </span>
          <h1
            className="text-5xl font-bold tracking-tight text-white mb-3"
            style={{ textShadow: "0 0 40px rgba(0,255,204,0.3)" }}
          >
            Prepare Your Session
          </h1>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-8 shadow-2xl flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center">
              <label className="text-sm font-semibold text-emerald-400 tracking-widest uppercase">
                Job Description
              </label>
              <span className="text-xs text-gray-500 font-mono">
                {charCount.jobDescription} chars
              </span>
            </div>
            <textarea
              name="jobDescription"
              value={formData.jobDescription}
              onChange={handleChange}
              rows={5}
              placeholder="Paste the job description here..."
              className="w-full bg-[#0f0f1a] border border-white/10 rounded-xl px-4 py-3 text-sm text-gray-200 focus:outline-none focus:border-emerald-400/60 transition-all"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-emerald-400 tracking-widest uppercase">
              Resume{" "}
              <span className="text-gray-500 normal-case tracking-normal font-normal">
                (PDF only)
              </span>
            </label>
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              onClick={() => document.getElementById("resumeInput").click()}
              className={`cursor-pointer rounded-xl border-2 border-dashed px-6 py-8 text-center transition-all 
                ${isDragging ? "border-emerald-400 bg-emerald-400/10" : "border-white/10 bg-[#0f0f1a] hover:border-emerald-400/40"}`}
            >
              {formData.resume ? (
                <div className="flex items-center justify-center gap-3">
                  <span className="text-2xl">📄</span>
                  <span className="text-emerald-400 font-medium text-sm">
                    {formData.resume.name}
                  </span>
                </div>
              ) : (
                <div>
                  <p className="text-3xl mb-2">☁️</p>
                  <p className="text-gray-400 text-sm">
                    Drag & drop your PDF, or{" "}
                    <span className="text-emerald-400 underline">browse</span>
                  </p>
                </div>
              )}
              <input
                id="resumeInput"
                type="file"
                accept="application/pdf"
                className="hidden"
                onChange={(e) => handleFileChange(e.target.files[0])}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center">
              <label className="text-sm font-semibold text-emerald-400 tracking-widest uppercase">
                About Yourself
              </label>
              <span className="text-xs text-gray-500 font-mono">
                {charCount.selfDescription} chars
              </span>
            </div>
            <textarea
              name="selfDescription"
              value={formData.selfDescription}
              onChange={handleChange}
              rows={5}
              placeholder="Tell us about your skills and goals..."
              className="w-full bg-[#0f0f1a] border border-white/10 rounded-xl px-4 py-3 text-sm text-gray-200 focus:outline-none focus:border-emerald-400/60 transition-all"
            />
          </div>

          {/* Buttons */}
          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="flex-1 py-3 rounded-xl text-sm font-bold tracking-widest uppercase bg-emerald-500 hover:bg-emerald-400 text-black transition-all shadow-lg"
            >
              {loading
                ? "Processing..."
                : submitted
                  ? "✓ Submitted"
                  : "Generate Interview Report"}
            </button>
            <button
              onClick={handleReset}
              className="px-5 py-3 rounded-xl text-sm font-semibold text-gray-400 border border-white/10 hover:text-red-400 transition-all"
            >
              Reset
            </button>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-3">
        {reports.map((report) => (
          <div key={report._id} className="flex gap-3">
            <div className="flex-1 bg-gray-800 border border-gray-700 rounded-xl overflow-hidden hover:border-gray-500 transition">
              <div
                className="flex items-start gap-3 p-4 cursor-pointer"
                onClick={() => setActiveNav(report.title)}
              >
                <span className="text-[0.7rem] font-bold text-[#ff2d78] bg-[rgba(255,45,120,0.1)] border border-[rgba(255,45,120,0.2)] rounded px-2 py-[2px] mt-[2px]">
                  Q{report.technicalQuestions.length}
                </span>

                <p className="flex-1 text-sm font-medium text-[#e6edf3] leading-relaxed">
                  {report.title}
                </p>

                <span
                  className={`transition ${open ? "rotate-180 text-[#ff2d78]" : "text-[#7d8590]"}`}
                >
                  ▼
                </span>
              </div>

              {open && (
                <div className="px-4 pb-4 border-t border-[#2a3348] pt-3 flex flex-col gap-3">
                  <div>
                    <span className="text-[0.68rem] font-bold uppercase text-[#a78bfa] bg-[rgba(167,139,250,0.1)] border border-[rgba(167,139,250,0.2)] px-2 py-[2px] rounded">
                      Intention
                    </span>
                    <p className="text-sm text-[#9da7b3] mt-1">
                      {report.technicalQuestions[0].intention}
                    </p>
                  </div>

                  <div>
                    <span className="text-[0.68rem] font-bold uppercase text-[#3fb950] bg-[rgba(63,185,80,0.1)] border border-[rgba(63,185,80,0.2)] px-2 py-[2px] rounded">
                      Model Answer
                    </span>
                    <p className="text-sm text-[#9da7b3] mt-1">
                      {report.technicalQuestions[0].answer}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
