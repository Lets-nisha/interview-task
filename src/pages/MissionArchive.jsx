import { useState } from "react";
import { Play } from "lucide-react";
import project1 from './img/project1.png'
import project2 from './img/project2.png'
import project3 from './img/project3.png'
import project4 from './img/project4.png'
import project5 from './img/project5.png'
import project6 from './img/project6.png'


const CATEGORIES = [
  "ALL MISSIONS",
  "AI BRAND FILMS",
  "BRANDED CAMPAIGNS",
  "SOCIAL CONTENT",
  "VISUAL IDENTITY",
  "EXPERIENCES",
];

const INITIAL_MISSIONS = [
  {
    id: 1,
    title: "[Project title]",
    category: "VISUAL IDENTITY",
    layout: "tall",
    hasPlay: false,
    image: project1
},
  {
    id: 2,
    title: "[Project title]",
    category: "AI BRAND FILMS",
    layout: "normal",
    hasPlay: true,
    image:project2
},
  {
    id: 3,
    title: "[Project title]",
    category: "EXPERIENCES",
    layout: "tall",
    hasPlay: false,
    image:project3
},
  {
    id: 4,
    title: "[Project title]",
    category: "BRANDED CAMPAIGNS",
    layout: "normal",
    hasPlay: false,
    image:project4
},
  {
    id: 5,
    title: "[Project title]",
    category: "AI BRAND FILMS",
    layout: "tall",
    hasPlay: false,
    image:project5
},
  {
    id: 6,
    title: "[Project title]",
    category: "SOCIAL CONTENT",
    layout: "normal",
    hasPlay: false,
    image: project6},
];

const EXTRA_MISSIONS = [
  {
    id: 7,
    title: "[Project title]",
    category: "EXPERIENCES",
    layout: "normal",
    hasPlay: true,
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 8,
    title: "[Project title]",
    category: "BRANDED CAMPAIGNS",
    layout: "normal",
    hasPlay: false,
    image:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 9,
    title: "[Project title]",
    category: "VISUAL IDENTITY",
    layout: "normal",
    hasPlay: false,
    image:
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=900&q=80",
  },
];

const MissionArchive = () => {
  const [activeCategory, setActiveCategory] = useState("ALL MISSIONS");
  const [showMore, setShowMore] = useState(false);

  const allMissions = showMore
    ? [...INITIAL_MISSIONS, ...EXTRA_MISSIONS]
    : INITIAL_MISSIONS;

  const filteredMissions =
    activeCategory === "ALL MISSIONS"
      ? allMissions
      : allMissions.filter((item) => item.category === activeCategory);

  return (
    <section
      id="services"
      className="mission-archive"
      aria-labelledby="mission-archive-heading"
    >
      <div className="mission-archive__stars" aria-hidden="true" />

      <div className="mission-archive__inner">
        <div className="mission-archive__header">
          <div>
            <span className="mission-archive__eyebrow">
              04 / MISSION ARCHIVE
            </span>
            <h2 id="mission-archive-heading" className="mission-archive__title">
              Navigate the
              <br />
              Mission Archive.
            </h2>
          </div>

          <p className="mission-archive__subtitle">
            Filterable by format. Every mission is a case study in creative
            direction and craft.
          </p>
        </div>

        <div
          className="mission-archive__filters"
          role="tablist"
          aria-label="Mission categories"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`mission-archive__tab ${
                  isActive ? "mission-archive__tab--active" : ""
                }`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="mission-archive__grid">
          {filteredMissions.map((mission) => (
            <article
              key={mission.id}
              className={`mission-card ${
                mission.layout === "tall" ? "mission-card--tall" : ""
              }`}
            >
              <img
                src={mission.image}
                alt={mission.title}
                className="mission-card__img"
                loading="lazy"
              />
              <div className="mission-card__overlay" />

              {mission.hasPlay && (
                <span className="mission-card__play" aria-hidden="true">
                  <Play size={16} fill="currentColor" />
                </span>
              )}

              <div className="mission-card__meta">
                <h3 className="mission-card__title">{mission.title}</h3>
              </div>
            </article>
          ))}
        </div>

        <div className="mission-archive__footer">
          <button
            type="button"
            className="mission-archive__more-btn"
            onClick={() => setShowMore((prev) => !prev)}
          >
            {showMore ? "SHOW LESS MISSIONS" : "LOAD MORE MISSIONS"}
          </button>
        </div>
      </div>
    </section>
  );
};

export default MissionArchive;