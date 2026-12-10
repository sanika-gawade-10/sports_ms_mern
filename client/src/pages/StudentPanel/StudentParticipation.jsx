
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Check,
  ArrowRight,
  Search,
  X,
  Trophy,
  Medal,
  ClipboardList,
  Award
} from "lucide-react";
import "../../styles/StudentPanel/StudentParticipation.css";

const API = "http://localhost:5000/api/participation";

const emptyForm = {
  name: "",
  stream: "",
  year: "",
  division: "",
  roll: "",
  sport: "",
  level: "",
  event_date: ""
};

const streams = ["BSc", "BMS", "BCom", "BAF", "BA", "BMMS", "BScIT"];
const levels = [
  "College",
  "State",
  "District",
  "Intercollegiate",
  "National",
  "International",
  "Zonal"
];

function getStudent() {
  try {
    return JSON.parse(localStorage.getItem("student") || "null");
  } catch {
    return null;
  }
}

function StudentParticipation() {
  const student = getStudent();
  const studentId = student?._id || student?.id;
  const studentName = student?.name || "";

  const [form, setForm] = useState({ ...emptyForm, name: studentName });
  const [preview, setPreview] = useState(null);
  const [submittedInfo, setSubmittedInfo] = useState(null);
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [search, setSearch] = useState("");

  const today = useMemo(() => {
    const d = new Date();
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    return d.toISOString().split("T")[0];
  }, []);

  const fetchRecords = useCallback(async () => {
    if (!studentId) {
      setError("Student ID is missing. Please logout and login again.");
      setFetching(false);
      return;
    }

    try {
      setFetching(true);

      const res = await fetch(
        `${API}/my-participations?studentId=${encodeURIComponent(studentId)}`
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Unable to load records.");
      }

      setRecords(data.participations || []);
    } catch (err) {
      setError(err.message || "Unable to fetch records.");
    } finally {
      setFetching(false);
    }
  }, [studentId]);

  useEffect(() => {
    fetchRecords();
  }, [fetchRecords]);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
    setError("");
  };

  const handlePreview = (e) => {
    e.preventDefault();
    setError("");

    if (!studentId) {
      setError("Please logout and login again.");
      return;
    }

    if (form.event_date > today) {
      setError("Event date cannot be in the future.");
      return;
    }

    setPreview({ ...form, name: studentName });

    setTimeout(() => {
      document.querySelector(".preview-card")?.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    }, 100);
  };

  const handleEdit = () => {
    setForm({ ...preview });
    setPreview(null);
  };

  const handleCancel = () => {
    setPreview(null);
    setForm({ ...emptyForm, name: studentName });
    setError("");
  };

  const handleSend = async () => {
    if (!preview || !studentId || loading) return;

    try {
      setLoading(true);
      setError("");

      const res = await fetch(`${API}/add`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...preview, studentId })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Submission failed.");
      }

      setSubmittedInfo({ ...preview });
      setPreview(null);
      setForm({ ...emptyForm, name: studentName });
      setSuccess(true);

      await fetchRecords();
    } catch (err) {
      setError(err.message || "Unable to submit participation.");
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date) =>
    date
      ? new Date(date).toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
          timeZone: "UTC"
        })
      : "-";

  const filteredRecords = records.filter((item) =>
    `${item.sport} ${item.level} ${item.event_date}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const uniqueSports = new Set(
    records.map((r) => r.sport?.toLowerCase()).filter(Boolean)
  ).size;

  const uniqueLevels = new Set(
    records.map((r) => r.level).filter(Boolean)
  ).size;

  const fields = [
    ["Full Name", preview?.name],
    ["Stream", preview?.stream],
    ["Class", preview?.year],
    ["Division", preview?.division],
    ["Roll Number", preview?.roll],
    ["Sport", preview?.sport],
    ["Participation Level", preview?.level],
    ["Event Date", preview ? formatDate(preview.event_date) : ""]
  ];

  return (
    <div className="student-participation">

      {error && (
        <div className="participation-error">
          <span>!</span>
          {error}
          <button type="button" onClick={() => setError("")}>
            <X size={17} />
          </button>
        </div>
      )}

      {/* PARTICIPATION FORM */}
      <section className="participation-card form-card">

        <div className="form-top-design">
          <div className="form-top-pattern"></div>

          <div className="form-top-content">
            <div className="form-top-icon">
              <Trophy size={25} />
            </div>

            <div>
              <span>YOUR SPORTS JOURNEY</span>
              <h2>Record Your Participation</h2>
              <p>
                Every game counts. Add your sporting experience to your record.
              </p>
            </div>
          </div>

          <div className="form-top-number">01</div>
        </div>

        <div className="form-inner">

          <div className="form-section-title">
            <div>
              <span className="section-label">PLAYER PROFILE</span>
              <h3>Let's get you on the scoreboard!</h3>
              <p>Enter your college details and participation information.</p>
            </div>

            <span className="required-label">* Required</span>
          </div>

          <div className="form-progress">
            <div className="progress-step active">
              <span>01</span>
              <div>Student Details</div>
            </div>

            <div className="progress-line"></div>

            <div className="progress-step active">
              <span>02</span>
              <div>Sports Details</div>
            </div>

            <div className="progress-line"></div>

            <div className={`progress-step ${preview ? "completed" : ""}`}>
              <span>{preview ? <Check size={15} /> : "03"}</span>
              <div>Preview</div>
            </div>
          </div>

          <form onSubmit={handlePreview}>
            <div className="participation-form-grid">

              <div className="participation-field">
                <label>Full Name <b>*</b></label>
                <input name="name" value={form.name} readOnly required />
                <small>Retrieved from your student account</small>
              </div>

              <div className="participation-field">
                <label>Stream <b>*</b></label>
                <select
                  name="stream"
                  value={form.stream}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select your stream</option>
                  {streams.map((v) => <option key={v}>{v}</option>)}
                </select>
              </div>

              <div className="participation-field">
                <label>Class <b>*</b></label>
                <select
                  name="year"
                  value={form.year}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select class</option>
                  {["FY", "SY", "TY"].map((v) => (
                    <option key={v}>{v}</option>
                  ))}
                </select>
              </div>

              <div className="participation-field">
                <label>Division <b>*</b></label>
                <select
                  name="division"
                  value={form.division}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select division</option>
                  {["A", "B", "C", "D"].map((v) => (
                    <option key={v}>{v}</option>
                  ))}
                </select>
              </div>

              <div className="participation-field">
                <label>Roll Number <b>*</b></label>
                <input
                  name="roll"
                  value={form.roll}
                  onChange={handleChange}
                  placeholder="Enter roll number"
                  required
                />
              </div>

              <div className="participation-field">
                <label>Sport Name <b>*</b></label>
                <input
                  name="sport"
                  value={form.sport}
                  onChange={handleChange}
                  placeholder="e.g. Cricket, Football, Athletics"
                  list="sports-options"
                  required
                />

                <datalist id="sports-options">
                  {[
                    "Cricket",
                    "Football",
                    "Kabaddi",
                    "Basketball",
                    "Volleyball",
                    "Athletics",
                    "Badminton",
                    "Chess",
                    "Table Tennis",
                    "Kho-Kho"
                  ].map((v) => (
                    <option key={v} value={v} />
                  ))}
                </datalist>
              </div>

              <div className="participation-field">
                <label>Participation Level <b>*</b></label>
                <select
                  name="level"
                  value={form.level}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select competition level</option>
                  {levels.map((v) => <option key={v}>{v}</option>)}
                </select>
              </div>

              <div className="participation-field">
                <label>Event Date <b>*</b></label>
                <input
                  type="date"
                  name="event_date"
                  max={today}
                  value={form.event_date}
                  onChange={handleChange}
                  required
                />
                <small>Select the actual participation date</small>
              </div>

            </div>

            <div className="form-bottom">
              <div className="form-note">
                <span>✦</span>
                Make sure your information is accurate.
              </div>

              <button type="submit" className="participation-preview-btn">
                Preview <ArrowRight size={17} />
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* PREVIEW */}
      {preview && (
        <section className="participation-card preview-card">
          <div className="preview-heading">
            <div className="preview-heading-icon">
              <Check size={21} />
            </div>

            <div>
              <span className="section-label">ALMOST THERE</span>
              <h3>Preview Your Participation</h3>
              <p>Check all your details before submitting.</p>
            </div>

            <span className="preview-badge">PREVIEW</span>
          </div>

          <div className="preview-details-grid">
            {fields.map(([label, value]) => (
              <div className="preview-detail" key={label}>
                <span>{label}</span>
                <strong>{value || "-"}</strong>
              </div>
            ))}
          </div>

          <div className="preview-actions">
            <button
              type="button"
              className="participation-send-btn"
              onClick={handleSend}
              disabled={loading}
            >
              {loading ? "Submitting..." : "Confirm & Submit"}
              {!loading && <ArrowRight size={16} />}
            </button>

            <button
              type="button"
              className="participation-edit-btn"
              onClick={handleEdit}
              disabled={loading}
            >
              Edit Details
            </button>

            <button
              type="button"
              className="participation-delete-btn"
              onClick={handleCancel}
              disabled={loading}
            >
              Delete
            </button>
          </div>
        </section>
      )}

      {/* PARTICIPATION HISTORY */}
      <section className="participation-card history-card">

        <div className="history-heading">
          <div>
            <span className="section-label">YOUR JOURNEY SO FAR</span>
            <h3>Participation Records</h3>
            <p>Your sporting experiences, all in one place.</p>
          </div>

          <div className="history-heading-icon">
            <Medal size={26} />
          </div>
        </div>

        {/* STATISTICS */}
        <div className="participation-stats">

          <div className="participation-stat stat-blue">
            <span className="stat-icon">
              <ClipboardList size={22} strokeWidth={2.2} />
            </span>

            <div>
              <strong>{records.length}</strong>
              <span>Total Records</span>
            </div>
          </div>

          <div className="participation-stat stat-purple">
            <span className="stat-icon">
              <Medal size={22} strokeWidth={2.2} />
            </span>

            <div>
              <strong>{uniqueSports}</strong>
              <span>Sports Played</span>
            </div>
          </div>

          <div className="participation-stat stat-aqua">
            <span className="stat-icon">
              <Award size={22} strokeWidth={2.2} />
            </span>

            <div>
              <strong>{uniqueLevels}</strong>
              <span>Competition Levels</span>
            </div>
          </div>

        </div>

        {/* SEARCH */}
        <div className="history-toolbar">
          <div>
            <h4>
              My Records <span>{records.length}</span>
            </h4>
            <p>Search through your participation history.</p>
          </div>

          <div className="participation-search">
            <Search size={17} />
            <input
              type="search"
              placeholder="Search sport or level..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* RECORDS TABLE */}
        <div className="participation-table-wrapper">
          <table className="participation-table">
            <thead>
              <tr>
                <th>NO.</th>
                <th>SPORT</th>
                <th>LEVEL</th>
                <th>EVENT DATE</th>
                <th>STATUS</th>
              </tr>
            </thead>

            <tbody>
              {fetching ? (
                <tr>
                  <td colSpan="5" className="empty-participation">
                    Loading records...
                  </td>
                </tr>
              ) : filteredRecords.length ? (
                filteredRecords.map((item, index) => (
                  <tr key={item._id || index}>
                    <td>
                      <span className="record-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </td>

                    <td>
                      <strong className="record-sport">
                        {item.sport}
                      </strong>
                    </td>

                    <td>
                      <span className="participation-level">
                        {item.level}
                      </span>
                    </td>

                    <td>{formatDate(item.event_date)}</td>

                    <td>
                      <span className="record-submitted">
                        <i></i> {item.status || "Submitted"}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="empty-participation">
                    <div className="empty-record">
                      <Trophy size={30} />

                      <strong>
                        {search
                          ? "No matching records"
                          : "Your sports journey starts here!"}
                      </strong>

                      <p>
                        {search
                          ? "Try another search."
                          : "Submit your first participation to see your records here."}
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="history-footer">
          Showing {filteredRecords.length} of {records.length} records
        </div>
      </section>

      {/* SUCCESS POPUP */}
      {success && (
        <div
          className="success-overlay"
          onClick={() => setSuccess(false)}
        >
          <div
            className="success-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="success-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="success-close"
              onClick={() => setSuccess(false)}
              aria-label="Close"
            >
              <X size={18} />
            </button>

            <div className="success-animation">
              <div className="success-ring">
                <Check size={37} strokeWidth={3} />
              </div>

              <span className="success-orbit orbit-one"></span>
              <span className="success-orbit orbit-two"></span>
            </div>

            <span className="success-eyebrow">
              SUBMISSION SUCCESSFUL
            </span>

            <h2 id="success-title">
              You're on the <span>Scoreboard!</span>
            </h2>

            <p>
              Your participation details have been successfully submitted.
              Keep playing, competing and achieving!
            </p>

            <div className="success-info">
              <span>YOUR PARTICIPATION</span>
              <strong>{submittedInfo?.sport}</strong>
              <small>{submittedInfo?.level} Level</small>
            </div>

            <button
              type="button"
              className="success-done-btn"
              onClick={() => {
                setSuccess(false);
                document.querySelector(".history-card")?.scrollIntoView({
                  behavior: "smooth",
                  block: "start"
                });
              }}
            >
              Awesome, Got It! <ArrowRight size={17} />
            </button>

            <span className="success-bottom-text">
              KEEP THE SPORTING SPIRIT ALIVE
            </span>
          </div>
        </div>
      )}

    </div>
  );
}

export default StudentParticipation;
