import React, { useEffect } from "react";
import "./App.css";

function App() {
  useEffect(() => {
    // Tab Switching
    const tabs = document.querySelectorAll(".tab");
    const tabContents = document.querySelectorAll(".tab-content");

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => t.classList.remove("active"));
        tabContents.forEach((content) => content.classList.remove("active"));
        tab.classList.add("active");
        const tabName = tab.getAttribute("data-tab");
        document.getElementById(tabName).classList.add("active");
      });
    });

    // Gallery Navigation
    const galleryTrack = document.getElementById("galleryTrack");
    const prevBtn = document.getElementById("galleryPrev");
    const nextBtn = document.getElementById("galleryNext");
    const galleryItems = document.querySelectorAll(".gallery-item");

    let currentIndex = 0;
    const itemsToShow = 3;
    const maxIndex = galleryItems.length - itemsToShow;

    const updateGallery = () => {
      const itemWidth = galleryItems[0].offsetWidth;
      const gap = 16;
      const translateX = -(currentIndex * (itemWidth + gap));
      galleryTrack.style.transform = `translateX(${translateX}px)`;
      prevBtn.classList.toggle("disabled", currentIndex === 0);
      nextBtn.classList.toggle("disabled", currentIndex >= maxIndex);
    };

    prevBtn.addEventListener("click", () => {
      if (currentIndex > 0) {
        currentIndex--;
        updateGallery();
      }
    });

    nextBtn.addEventListener("click", () => {
      if (currentIndex < maxIndex) {
        currentIndex++;
        updateGallery();
      }
    });

    const addImageBtn = document.querySelector(".add-image-btn");
    addImageBtn.addEventListener("click", () => {
      alert("Add Image functionality: This would open an image upload dialog!");
    });

    const helpIcons = document.querySelectorAll(".help-icon");
    helpIcons.forEach((icon) => {
      icon.addEventListener("click", () => {
        alert("Help: This section provides information about Dave's portfolio.");
      });
    });

    updateGallery();
    window.addEventListener("resize", updateGallery);
  }, []);

  return (
    <div className="container">
      {/* Left Side */}
      <div className="left-side"></div>

      {/* Right Side */}
      <div className="right-side">
        {/* Tabs Widget */}
        <div className="widget">
          <div className="help-icon">?</div>

          <div className="tabs-container">
            <button className="tab active" data-tab="about">
              About Me
            </button>
            <button className="tab" data-tab="experiences">
              Experiences
            </button>
            <button className="tab" data-tab="recommended">
              Recommended
            </button>
          </div>

          {/* About Me */}
          <div className="tab-content active" id="about">
            <h2>About Me</h2>
            <p>
              Hi! I'm Noman Khan, currently pursuing my B.Tech in Computer
              Science and Engineering with a specialization in Game Technology
              at SRM Institute of Science and Technology, Chennai (KTR Campus).
            </p>
            <p>
              I'm an enthusiastic learner exploring Figma, HTML, CSS, Data
              Structures, Kotlin, and Jetpack. I enjoy working in teams, adapting
              to new challenges, and continuously improving my skills. I'm also
              confident in handling pressure and staying focused on achieving
              goals.
            </p>
          </div>

          {/* Experiences */}
          <div className="tab-content" id="experiences">
            <h2>Experiences</h2>

            <div className="experience-item">
              <h3>AI-Based E-Commerce Platform for Local Artisans</h3>
              <div className="duration">2025 - Present</div>
              <p>
                Working on an ongoing project aimed at supporting local artisans
                through an AI-powered platform that compares product data,
                reviews, and prices across multiple e-commerce sites.
              </p>
            </div>

            <div className="experience-item">
              <h3>SpeakPic (Personal Project Idea)</h3>
              <div className="duration">Planned - 2025</div>
              <p>
                Conceptualized an Android application that allows users to attach
                voice messages to pictures — making it easier to add explanations
                to study notes or share personal audio memories.
              </p>
            </div>

            <div className="experience-item">
              <h3>Logo Design Competition</h3>
              <div className="duration">2023</div>
              <p>
                Secured 2nd place in a class logo design competition, creating a
                meaningful and creative logo using Figma and showcasing strong
                visual design skills.
              </p>
            </div>
          </div>

          {/* Recommended */}
          <div className="tab-content" id="recommended">
            <h2>Recommended</h2>

            <div className="recommended-item">
              <h3>Android App Development</h3>
              <p>
                Learning to build modern Android apps using Kotlin and Jetpack,
                with practical projects like SpeakPic.
              </p>
            </div>

            <div className="recommended-item">
              <h3>Web Development</h3>
              <p>
                Exploring HTML, CSS, and responsive design to create functional
                and visually appealing websites.
              </p>
            </div>

            <div className="recommended-item">
              <h3>UI/UX Design with Figma</h3>
              <p>
                Designing clean, user-friendly interfaces for both web and mobile
                applications.
              </p>
            </div>

            <div className="recommended-item">
              <h3>AI & Smart Tools Integration</h3>
              <p>
                Studying how AI can enhance app and web functionality, like
                AI-driven product comparison for e-commerce projects.
              </p>
            </div>
          </div>
        </div>

        {/* Gallery */}
        <div className="widget">
          <div className="help-icon">?</div>

          <div className="gallery-header">
            <h2>Gallery</h2>
            <button className="add-image-btn">+ ADD IMAGE</button>
          </div>

          <div className="gallery-container">
            <div className="gallery-wrapper">
              <div className="gallery-track" id="galleryTrack">
                {[
                  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400",
                  "https://images.unsplash.com/photo-1577495508048-b635879837f1?w=400",
                  "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=400",
                  "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=400",
                  "https://images.unsplash.com/photo-1514565131-fce0801e5785?w=400",
                ].map((src, i) => (
                  <div className="gallery-item" key={i}>
                    <img src={src} alt={`Gallery item ${i + 1}`} />
                  </div>
                ))}
              </div>
            </div>

            <button
              className="gallery-nav gallery-nav-left"
              id="galleryPrev"
              aria-label="Previous image"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
              </svg>
            </button>

            <button
              className="gallery-nav gallery-nav-right"
              id="galleryNext"
              aria-label="Next image"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <path d="M10 6l1.41 1.41L8.59 10H18v2H8.59l2.82 2.59L10 18l-6-6z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
