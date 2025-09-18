import React, { useRef, useEffect } from "react";

const Projects = () => {
  const sectionRef = useRef();

  useEffect(() => {
    const section = sectionRef.current;
    const onScroll = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          section.classList.add("visible");
        }
      });
    };
    const observer = new window.IntersectionObserver(onScroll, { threshold: 0.2 });
    if (section) observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const projectData = [
    {
      before:"/assets/images/cotton.webp",
      after: "/assets/images/cotton.webp",
     before:"/assets/images/cotton.webp",
      after: "/assets/images/cotton.webp",
      title: "Agbara Industrial Park",
      desc: "Consistent supply of high-grade industrial chemicals.",
    },
    {
      before:"/assets/images/cotton.webp",
      after: "/assets/images/cotton.webp",
      before:"/assets/images/cotton.webp",
      after: "/assets/images/cotton.webp",
      title: "Lagos Factory Upgrade",
      desc: "Transforming operations with modernized chemical supplies.",
    },
    {
      before:"/assets/images/cotton.webp",
      after: "/assets/images/cotton.webp",
      title: "Refinery Improvement",
      desc: "Improved safety and efficiency with upgraded solutions.",
    },
    {
      before:"/assets/images/cotton.webp",
      after: "/assets/images/cotton.webp",
      before:"/assets/images/cotton.webp",
      after: "/assets/images/cotton.webp",
      title: "Construction Chemicals",
      desc: "High-performance supply for industrial construction sites.",
    },
  ];

  return (
    <section id="projects" ref={sectionRef} className="projects-animate">
      <h2 className="projects-title">Our Projects</h2>
      <div className="projects-grid">
        {projectData.map((proj, index) => (
          <div className="project-card" key={index}>
            <div className="before-after">
              <div className="before">
                <img src={proj.before} alt="Before" />
                <span className="label before-label">Before</span>
              </div>
              <div className="arrow-circle">➔</div>
              <div className="after">
                <img src={proj.after} alt="After" />
                <span className="label after-label">After</span>
              </div>
            </div>
            <div className="project-info">
                
              <h3>{proj.title}</h3>
              <p>{proj.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
