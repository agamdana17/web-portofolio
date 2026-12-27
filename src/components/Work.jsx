/** @format */

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { useTranslation } from "react-i18next";

import work1 from "../assets/work1.png";
import work2 from "../assets/work2.png";
import work3 from "../assets/work3.png";
import work4 from "../assets/work4.png";
import work5 from "../assets/work5.png";
import work6 from "../assets/work6.png";

// Repository GitHub
const GITHUB_REPO_1 = "https://github.com/agamdana17/Sangkar.git";
const GITHUB_REPO_2 =
  "https://github.com/agamdana17/presensifacerecognition-app.git";
const GITHUB_REPO_3 = "https://github.com/agamdana17/Web_Portofolio.git";

// Data Featured Projects
const PROJECTS = [
  {
    id: 1,
    title: "workSection.projects.title1",
    desc: "workSection.projects.desc1",
    image: work1,
    technologies: ["Laravel", "PHP", "MySQL", "Tailwind Css"],
    github: GITHUB_REPO_1,
  },
  {
    id: 2,
    title: "workSection.projects.title2",
    desc: "workSection.projects.desc2",
    image: work4,
    technologies: [
      "Laravel",
      "PHP",
      "YOLOv8",
      "MySQL",
      "FastAPI",
      "Python",
      "FaceNet",
      "OpenCV",
    ],
    github: GITHUB_REPO_2,
  },
  {
    id: 3,
    title: "workSection.projects.title3",
    desc: "workSection.projects.desc3",
    image: work3,
    technologies: ["React", "Tailwind Css"],
    github: GITHUB_REPO_3,
  },
  {
    id: 4,
    title: "workSection.projects.comingsoon",
    desc: "workSection.projects.comingsoon",
    image: work2,
    technologies: ["..."],
    github: null,
  },
  {
    id: 5,
    title: "workSection.projects.comingsoon",
    desc: "workSection.projects.comingsoon",
    image: work5,
    technologies: ["..."],
    github: null,
  },
  {
    id: 6,
    title: "workSection.projects.comingsoon",
    desc: "workSection.projects.comingsoon",
    technologies: ["..."],
    image: work6,
    github: null,
  },
];

const GAP = 24;

const Work = () => {
  const { t } = useTranslation();
  const containerRef = useRef(null);
  const startXRef = useRef(0);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(3);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [hoveredProject, setHoveredProject] = useState(null);
  const isInView = useInView(containerRef, {
    once: true,
    amount: 0.1,
  });

  // Menentukan jumlah kartu berdasarkan ukuran layar
  useEffect(() => {
    const updateItemsPerPage = () => {
      if (window.innerWidth < 640) {
        setItemsPerPage(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerPage(2);
      } else {
        setItemsPerPage(3);
      }
    };

    updateItemsPerPage();

    window.addEventListener("resize", updateItemsPerPage);

    return () => {
      window.removeEventListener("resize", updateItemsPerPage);
    };
  }, []);

  // Menghitung jumlah halaman pagination
  const totalPages = Math.ceil(PROJECTS.length / itemsPerPage);

  const currentPage = Math.min(
    Math.floor(currentIndex / itemsPerPage),
    totalPages - 1,
  );

  const maxIndex = Math.max(0, (totalPages - 1) * itemsPerPage);

  // Animasi kartu
  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 35,
    },
    visible: (index) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        delay: (index % itemsPerPage) * 0.12,
      },
    }),
  };

  // Memulai drag
  const handlePointerDown = (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) {
      return;
    }

    startXRef.current = event.clientX;

    setIsDragging(true);

    event.currentTarget.setPointerCapture(event.pointerId);
  };

  // Menggeser kartu
  const handlePointerMove = (event) => {
    if (!isDragging) return;

    const distance = startXRef.current - event.clientX;

    setDragOffset(distance);
  };

  // Mengakhiri drag
  const handlePointerUp = (event) => {
    if (!isDragging) return;

    const distance = startXRef.current - event.clientX;
    const threshold = 50;

    if (distance > threshold) {
      setCurrentIndex((prev) => Math.min(prev + itemsPerPage, maxIndex));
    } else if (distance < -threshold) {
      setCurrentIndex((prev) => Math.max(prev - itemsPerPage, 0));
    }

    setIsDragging(false);
    setDragOffset(0);
  };

  // Membatalkan drag
  const handlePointerCancel = () => {
    setIsDragging(false);
    setDragOffset(0);
  };

  // Navigasi pagination
  const handlePagination = (pageIndex) => {
    setCurrentIndex(Math.min(pageIndex * itemsPerPage, maxIndex));
  };

  // Lebar setiap kartu
  const cardWidth = `calc((100% - ${
    GAP * (itemsPerPage - 1)
  }px) / ${itemsPerPage})`;

  // Posisi slider
  const sliderTransform = `calc(
    -${currentPage * 100}%
    - ${currentPage * GAP}px
    - ${dragOffset}px
  )`;

  return (
    <section
      id="work"
      className="min-h-screen bg-zinc-950 text-white
      py-24 sm:py-28 lg:py-20 px-4 font-poppins scroll-mt-16">
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: -25 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12">
          <p
            className="text-emerald-400 font-semibold
          text-xs sm:text-sm tracking-[0.3em] uppercase mb-2">
            {t("workSection.myportofolio")}
          </p>

          <h2 className="text-3xl sm:text-4xl font-bold">
            {t("workSection.heading")}{" "}
            <span
              className="bg-linear-to-r from-emerald-400
            to-emerald-500 bg-clip-text text-transparent">
              {t("workSection.highlight")}
            </span>
          </h2>

          <div
            className="w-14 sm:w-16 h-1 bg-emerald-400
          mx-auto mt-4 rounded-full"
          />
        </motion.div>

        {/* Project Carousel */}
        <div
          ref={containerRef}
          className="relative overflow-hidden cursor-grab
          active:cursor-grabbing touch-pan-y select-none"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}>
          <motion.div
            className="flex gap-6"
            style={{
              transform: `translateX(${sliderTransform})`,
              transition: isDragging ? "none" : "transform 0.5s ease-in-out",
            }}>
            {PROJECTS.map((project, index) => (
              <motion.div
                key={project.id}
                custom={index}
                variants={cardVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                style={{
                  flex: `0 0 ${cardWidth}`,
                }}
                className="min-w-0">
                <div
                  className="h-full overflow-hidden rounded-xl
                  bg-zinc-900/60 border border-zinc-800
                  hover:border-emerald-400/50
                  shadow-lg hover:shadow-emerald-400/10
                  transition-all duration-300">
                  {/* Project Image */}
                  <div className="relative h-44 sm:h-48 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      draggable="false"
                      loading="lazy"
                      className="w-full h-full object-cover
                      transition-transform duration-500
                      group-hover:scale-105"
                    />

                    {/* Image Overlay */}
                    <div
                      className="absolute inset-0
                    bg-linear-to-t from-zinc-950/70
                    via-transparent to-transparent
                    pointer-events-none"
                    />

                    {/* GitHub Button */}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        draggable="false"
                        onPointerDown={(event) => event.stopPropagation()}
                        onClick={(event) => event.stopPropagation()}
                        aria-label={`Lihat repository GitHub ${project.title}`}
                        title="Lihat repository GitHub"
                        className="absolute top-3 right-3 z-20
                        flex items-center justify-center
                        w-10 h-10 rounded-full
                        bg-zinc-950/90 text-white
                        hover:bg-emerald-400 hover:text-zinc-950
                        transition-all duration-300 shadow-lg">
                        <FaGithub className="w-5 h-5" />
                      </a>
                    )}
                  </div>

                  {/* Project Information */}

                  {/* Project Information */}
                  <div className="p-4 sm:p-5">
                    <h3
                      className="text-base sm:text-lg font-bold mb-2
                      text-white group-hover:text-emerald-400
                      transition-colors duration-300">
                      {t(project.title)}
                    </h3>

                    {/* Project Description */}
                    <div className="relative min-h-[4.875em] mb-5">
                      <p
                        onMouseEnter={() => setHoveredProject(project.id)}
                        onMouseLeave={() => setHoveredProject(null)}
                        className={`text-zinc-400 text-xs sm:text-sm
                        leading-relaxed cursor-pointer
                        ${
                          hoveredProject === project.id
                            ? "absolute top-0 left-0 right-0 z-30 bg-zinc-900 rounded-md p-2 shadow-xl border border-zinc-700"
                            : "line-clamp-3"
                        }`}>
                        {t(project.desc)}
                      </p>
                    </div>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1.5
                          bg-zinc-800/80 text-zinc-300
                          text-[10px] sm:text-xs rounded-full
                          border border-zinc-700/50">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Pagination */}
        <div className="flex justify-center items-center gap-2 mt-8">
          {Array.from({ length: totalPages }).map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => handlePagination(index)}
              aria-label={`Tampilkan halaman ${index + 1}`}
              aria-current={currentPage === index ? "page" : undefined}
              className={`h-2 rounded-full
              transition-all duration-300
              ${
                currentPage === index
                  ? "w-8 bg-emerald-400"
                  : "w-2 bg-zinc-600 hover:bg-zinc-400"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
