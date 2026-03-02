function TeacherSubmissions() {
  const submissions = [
    {
      file: "frontend_v3.zip",
      student: "Alex Johnson",
      project: "E-Commerce Platform",
      time: "2 hours ago",
      status: "Pending",
    },
    {
      file: "final_report.pdf",
      student: "Sarah Chen",
      project: "Healthcare System",
      time: "5 hours ago",
      status: "Reviewed",
    },
    {
      file: "presentation.pptx",
      student: "Emma Williams",
      project: "Portfolio App",
      time: "1 day ago",
      status: "Approved",
    },
  ];

  const getStatusClass = (status) => {
    if (status === "Pending") return "pending";
    if (status === "Reviewed") return "reviewed";
    if (status === "Approved") return "approved";
    return "";
  };

  return (
    <>
      <div className="topbar">
        <div>
          <h1>Submissions</h1>
          <p>Manage project uploads</p>
        </div>
      </div>

      <div className="content-area">

        {/* TOP PROJECT CARDS */}
        <div className="teacher-projects-row">

          <div className="teacher-project-card">
            <div className="tags">
              <span>Python</span>
              <span>Django</span>
              <span>React</span>
              <span>ML</span>
            </div>

            <div className="progress-section">
              <span>Progress</span>
              <span>92%</span>
            </div>

            <div className="progress-bar">
              <div className="progress-fill" style={{ width: "92%" }}></div>
            </div>

            <div className="project-footer">
              <span>Due Feb 28, 2026</span>
              <span>19 files</span>
            </div>
          </div>

          <div className="teacher-project-card">
            <div className="tags">
              <span>Solidity</span>
              <span>Web3</span>
              <span>React</span>
              <span>IPFS</span>
            </div>

            <div className="progress-section">
              <span>Progress</span>
              <span>30%</span>
            </div>

            <div className="progress-bar">
              <div className="progress-fill" style={{ width: "30%" }}></div>
            </div>

            <div className="project-footer">
              <span>Due May 10, 2026</span>
              <span>3 files</span>
            </div>
          </div>

        </div>

        {/* RECENT SUBMISSIONS */}
        <div className="teacher-submissions-card">
          <h3>Recent Submissions</h3>

          {submissions.map((item, index) => (
            <div className="submission-row" key={index}>

              <div className="file-icon">📄</div>

              <div className="submission-info">
                <div className="file-name">{item.file}</div>
                <div className="file-meta">
                  {item.student} · {item.project}
                </div>
              </div>

              <div className="submission-time">
                {item.time}
              </div>

              <div className={`status-badge ${getStatusClass(item.status)}`}>
                {item.status}
              </div>

              <div className="actions">
                👁 ⬇
              </div>

            </div>
          ))}

        </div>

      </div>
    </>
  );
}

export default TeacherSubmissions;