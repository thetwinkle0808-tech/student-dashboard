import "./App.css";

function App() {
  const assignments = [
    {
      title: "DSA Assignment",
      due: "10 May",
      status: "Pending",
    },
    {
      title: "React Project",
      due: "15 May",
      status: "Completed",
    },
    {
      title: "DBMS Notes",
      due: "18 May",
      status: "Pending",
    },
  ];

  return (
    <div className="dashboard">

      {/* Sidebar */}
      <div className="sidebar">
        <h2>Student Panel</h2>

        <ul>
          <li>Dashboard</li>
          <li>Attendance</li>
          <li>Assignments</li>
          <li>Results</li>
          <li>Settings</li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="main">

        {/* Navbar */}
        <div className="navbar">
          <h1>Welcome, Twinkle 👋</h1>
          <button>Logout</button>
        </div>

        {/* Cards */}
        <div className="cards">

          <div className="card">
            <h3>Attendance</h3>
            <p>92%</p>
          </div>

          <div className="card">
            <h3>CGPA</h3>
            <p>8.7</p>
          </div>

          <div className="card">
            <h3>Assignments</h3>
            <p>3 Pending</p>
          </div>

          <div className="card">
            <h3>Subjects</h3>
            <p>6 Active</p>
          </div>

        </div>

        {/* Assignment Section */}
        <div className="assignment-section">
          <h2>Recent Assignments</h2>

          {assignments.map((item, index) => (
            <div className="assignment-card" key={index}>
              <div>
                <h3>{item.title}</h3>
                <p>Due: {item.due}</p>
              </div>

              <span
                className={
                  item.status === "Completed"
                    ? "completed"
                    : "pending"
                }
              >
                {item.status}
              </span>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default App;