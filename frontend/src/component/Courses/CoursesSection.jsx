import React, { useState, useEffect } from "react";
import "./CoursesSection.css";

const csCourses = [
  {
    code: "IT-101",
    track: "Basic",
    category: "Computer Basics",
    title: "Computer Fundamentals & OS",
    desc: "Learn computer hardware, Windows/Linux operating systems, file management, and essential troubleshooting.",
    syllabus: [
      "Computer Architecture, Hardware & Peripherals",
      "Windows & Linux File Systems and Settings",
      "System Utilities, Backups & Basic Troubleshooting",
      "Cyber Hygiene, Antivirus & Safe Computing",
    ],
  },
  {
    code: "IT-102",
    track: "Basic",
    category: "Office Productivity",
    title: "MS Office & Digital Workspace",
    desc: "Master professional documentation, spreadsheet formulas, data charts, and business presentations.",
    syllabus: [
      "Document Formatting, Templates & Reports in Word",
      "Formulas, Functions, Pivot Tables & Charts in Excel",
      "Slide Design & Business Presentations in PowerPoint",
      "Cloud Collaboration with Google Workspace & Email",
    ],
  },
  {
    code: "IT-103",
    track: "Basic",
    category: "Digital Literacy",
    title: "Internet, Networking & Cloud Basics",
    desc: "Understand how the internet works, local Wi-Fi setup, cloud storage, and everyday online tools.",
    syllabus: [
      "How the Web Works: Browsers, DNS & IP Addresses",
      "Home & Office Wi-Fi Setup and Network Security",
      "Cloud Storage, File Sharing & Online Forms",
      "Password Managers, 2FA & Phishing Protection",
    ],
  },
  {
    code: "CS-101",
    track: "Programming",
    category: "Programming",
    title: "Core Java & OOP Mastery",
    desc: "Master object-oriented principles, collections, exception handling, and multithreading in Java.",
    syllabus: [
      "Classes, Objects, Constructors & Encapsulation",
      "Inheritance, Polymorphism, Abstract Classes & Interfaces",
      "Java Collections Framework & Generics",
      "Exception Handling, File I/O & Multithreading",
    ],
  },
  {
    code: "CS-202",
    track: "Programming",
    category: "Algorithms",
    title: "Data Structures & Algorithms",
    desc: "Solve complex problems using arrays, trees, graphs, dynamic programming, and time-complexity analysis.",
    syllabus: [
      "Big-O Analysis, Arrays, Strings & Two Pointers",
      "Linked Lists, Stacks, Queues & Hashing",
      "Binary Trees, BSTs, Heaps & Recursion",
      "Graph Traversals (BFS/DFS) & Dynamic Programming",
    ],
  },
  {
    code: "CS-301",
    track: "Programming",
    category: "Web Development",
    title: "Full-Stack Web Development",
    desc: "Build responsive frontends with HTML, CSS, and JavaScript connected to RESTful backend APIs.",
    syllabus: [
      "Semantic HTML5 & Responsive CSS Grid/Flexbox",
      "Modern JavaScript (ES6+), DOM & Async Fetch",
      "React Components, State & Hooks",
      "Connecting Frontend Apps to REST APIs",
    ],
  },
];

const filterOptions = [
  { label: "All Courses", value: "All" },
  { label: "Basic Courses", value: "Basic" },
  { label: "Programming Courses", value: "Programming" },
];

function CourseCard({ course, onSelect }) {
  return (
    <div className="course-card">
      <div className="card-top">
        <span className="track-pill">{course.track}</span>
        <span>{course.code}</span>
      </div>
      <div className="card-content">
        <span className="tag">{course.category}</span>
        <h3>{course.title}</h3>
        <p>{course.desc}</p>
        <div className="card-bottom">
          <span>
            Duration: {course.weeks} Weeks | Γÿà {course.rating}
          </span>
          <button
            className="btn"
            type="button"
            onClick={() => onSelect(course)}
          >
            View Syllabus
          </button>
        </div>
      </div>
    </div>
  );
}

function SyllabusModal({ course, onClose }) {
  useEffect(() => {
    if (!course) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [course]);

  if (!course) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="tag">
              {course.track} ΓÇó {course.code} ΓÇó {course.category}
            </span>
            <h3>{course.title}</h3>
          </div>
          <button
            className="close-btn"
            type="button"
            onClick={onClose}
            aria-label="Close"
          >
            ├ù
          </button>
        </div>

        <p className="modal-meta">
          Duration: <strong>{course.weeks} Weeks</strong> &nbsp;|&nbsp; Rating:{" "}
          <strong>Γÿà {course.rating}</strong>
        </p>

        <ul className="syllabus-list">
          {course.syllabus.map((topic, idx) => (
            <li key={idx}>
              <span className="week-badge">Module {idx + 1}:</span>
              <span>{topic}</span>
            </li>
          ))}
        </ul>

        <div className="modal-footer">
          <button className="btn" type="button" onClick={onClose}>
            Close Syllabus
          </button>
        </div>
      </div>
    </div>
  );
}

export default function CoursesSection() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [activeFilter, setActiveFilter] = useState("All");

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=6")
      .then((response) => response.json())
      .then((data) => {
        const combined = data.products.map((item, i) => ({
          ...csCourses[i],
          rating: item.rating,
          weeks: 4 + i,
        }));
        setCourses(combined);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, []);

  const filteredCourses =
    activeFilter === "All"
      ? courses
      : courses.filter((course) => course.track === activeFilter);

  return (
    <section className="main-container">
      <div className="header-box">
        <h2>Explore Our Programs</h2>
        <p>
          Industry-aligned Basic IT and Programming courses designed to build
          practical skills.
        </p>

        <div className="filter-bar" role="group" aria-label="Filter courses">
          {filterOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              className={`filter-btn ${
                activeFilter === option.value ? "active" : ""
              }`}
              onClick={() => setActiveFilter(option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {loading && <p className="status-msg">Loading courses...</p>}
      {error && <p className="status-msg">Unable to load courses right now.</p>}

      {!loading && !error && (
        <div className="courses-grid">
          {filteredCourses.map((course) => (
            <CourseCard
              key={course.code}
              course={course}
              onSelect={setSelectedCourse}
            />
          ))}
        </div>
      )}

      <SyllabusModal
        course={selectedCourse}
        onClose={() => setSelectedCourse(null)}
      />
    </section>
  );
}
