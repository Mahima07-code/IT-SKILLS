import React, { useState, useEffect } from "react";
import "./CoursesSection.css";

const csCourses = [
  {
    code: "CS-101",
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
  {
    code: "CS-205",
    category: "Databases",
    title: "Relational Databases & SQL",
    desc: "Design normalized schemas, write complex SQL joins, and optimize queries in MySQL and PostgreSQL.",
    syllabus: [
      "ER Modeling, Primary/Foreign Keys & Normalization",
      "DDL & DML Queries, Constraints & Transactions",
      "Inner/Outer Joins, Subqueries & Aggregations",
      "Indexing & Query Performance Tuning",
    ],
  },
  {
    code: "CS-401",
    category: "Backend",
    title: "Spring Boot Microservices",
    desc: "Develop production-ready REST APIs, authentication layers, and scalable microservices.",
    syllabus: [
      "Spring Core, Dependency Injection & Spring Boot Setup",
      "Building RESTful Controllers & Request Validation",
      "Spring Data JPA & Cloud Database Integration",
      "JWT Authentication & Microservice Communication",
    ],
  },
  {
    code: "CS-405",
    category: "Architecture",
    title: "System Design & LLD",
    desc: "Learn low-level class modeling, SOLID principles, design patterns, and distributed system basics.",
    syllabus: [
      "SOLID Principles & Clean Code Architecture",
      "Creational, Structural & Behavioral Design Patterns",
      "Database Schema & API Contract Design",
      "Caching, Load Balancing & Scalability Basics",
    ],
  },
];

function CourseCard({ course, onSelect }) {
  return (
    <div className="course-card">
      <div className="card-top">{course.code}</div>
      <div className="card-content">
        <span className="tag">{course.category}</span>
        <h3>{course.title}</h3>
        <p>{course.desc}</p>
        <div className="card-bottom">
          <span>
            Duration: {course.weeks} Weeks | ★ {course.rating}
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
  if (!course) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="tag">
              {course.code} • {course.category}
            </span>
            <h3>{course.title}</h3>
          </div>
          <button
            className="close-btn"
            type="button"
            onClick={onClose}
            aria-label="Close"
          >
            ×
          </button>
        </div>

        <p className="modal-meta">
          Duration: <strong>{course.weeks} Weeks</strong> &nbsp;|&nbsp; Rating:{" "}
          <strong>★ {course.rating}</strong>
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

  return (
    <section className="main-container">
      <div className="header-box">
        <h2>Explore Our Programs</h2>
        <p>
          Industry-aligned Computer Science courses designed to build practical
          skills.
        </p>
      </div>

      {loading && <p className="status-msg">Loading courses...</p>}
      {error && <p className="status-msg">Unable to load courses right now.</p>}

      {!loading && !error && (
        <div className="courses-grid">
          {courses.map((course) => (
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