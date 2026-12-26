import styles from "./ProjectsStyles.module.css";
import cocoaapp from "../../assets/projects/cocoaapp.webp";
import cocoaappVideo from "../../assets/projects/cocoaapp.mp4";
import spokencv from "../../assets/projects/spokencv.webp";
import spokencvVideo from "../../assets/projects/spokencv.mp4";
import serena from "../../assets/projects/serena.webp";
import serenaVideo from "../../assets/projects/serena.mp4";
import netdrive from "../../assets/projects/netdrive.webp";
import netdriveVideo from "../../assets/projects/netdrive.mp4";
import automatch from "../../assets/projects/automatch.webp";
import automatchVideo from "../../assets/projects/automatch.mp4";
import packtrack from "../../assets/projects/packtrack.webp";
import packtrackVideo from "../../assets/projects/packtrack.mp4";
import dfsha from "../../assets/projects/dfsha.webp";
import dfshaVideo from "../../assets/projects/dfsha.mp4";
import kairon from "../../assets/projects/kairon.webp";
import kaironVideo from "../../assets/projects/kairon.mp4";
import crm from "../../assets/projects/crm.webp";
import crmVideo from "../../assets/projects/crm.mp4";
import ProjectCard from "../common/ProjectCard";
import { useRef } from "react";
import { animateProjectCards, animateSectionTitle, useAnimations } from "../animations/animations";

// Project data
const projectsData = [
  {
    id: 1,
    title: "CocoaApp",
    subtitle: "Smart Cacao Monitoring Platform",
    description: "Disease and late harvests cost cacao growers their crop. CocoaApp maps every tree, tracks how ripe or sick each fruit is, and sends an alert when one needs attention.",
    image: cocoaapp,
    video: cocoaappVideo,
    features: [
      "3D view of the farm over real terrain, with a flat Leaflet map as an option",
      "Fruit ripeness tracking (inmaduro, transición, maduro, enfermo)",
      "Zone analysis with clustering and automatic notifications",
      "Agricultural statistics dashboard with visualizations",
      "Secure authentication and cloud data with Supabase",
      "FastAPI backend with REST API and profile-based statistics"
    ],
    technologies: ["React", "Three.js", "FastAPI", "Supabase"],
    liveUrl: "https://cocoa-frontend-ytxc.onrender.com/",
    githubUrl: "https://github.com/RiveroDeveloper/cocoapp"
  },
  {
    id: 2,
    title: "AutoMatch",
    subtitle: "Vehicle Marketplace & Comparison Platform",
    description: "Choosing a car means jumping between ads, spec sheets and currencies. AutoMatch compares cars spec by spec and shows every price in your currency.",
    image: automatch,
    video: automatchVideo,
    features: [
      "Advanced vehicle search with multi-filter (make, category, year, price)",
      "Side-by-side vehicle comparison with spec-by-spec breakdown",
      "Multi-currency support (USD, COP, EUR) with live exchange rates",
      "PDF and Excel report generation for any vehicle",
      "JWT authentication with shopping cart functionality",
      "Full internationalization (English/Spanish) with translation management",
      "Deployed as a combined Nginx + Django container on Render"
    ],
    technologies: ["React", "Three.js", "Django", "Docker"],
    liveUrl: "https://automatch-q0b8.onrender.com/",
    githubUrl: "https://github.com/RiveroDeveloper/auto-match"
  },
  {
    id: 3,
    title: "NetDrive",
    subtitle: "Autonomous Vehicle Telemetry System",
    description: "A vehicle with no driver still needs someone watching it. NetDrive sends its speed, battery and temperature to many people at once, and only admins can steer.",
    image: netdrive,
    video: netdriveVideo,
    features: [
      "Multi-threaded TCP server in C with one thread per client",
      "Token and role-based authentication (Admin / Observer)",
      "Live telemetry broadcast every 10 seconds to all authenticated clients",
      "WebSocket-TCP bridge for real-time browser connectivity",
      "Admin panel with vehicle control commands (speed, direction)",
      "Persistent systemd services and Nginx reverse proxy with TLS on VPS",
      "Environment-based config to avoid hardcoding endpoints in source"
    ],
    technologies: ["C", "Node.js", "WebSocket", "Nginx"],
    liveUrl: "https://net-drive-kappa.vercel.app/",
    githubUrl: "https://github.com/RiveroDeveloper/net-drive"
  },
  {
    id: 4,
    title: "DFSha",
    subtitle: "Distributed File System",
    description: "Keep a file on one machine and you lose it when that machine fails. DFSha splits it across several, and when one goes down the others rebuild the copies.",
    image: dfsha,
    video: dfshaVideo,
    features: [
      "Files cut into blocks, with three copies of each on different machines",
      "Missing copies rebuilt automatically when a machine stops answering",
      "A second NameNode takes over if the one in charge fails",
      "Every block checked with SHA-256 when it is written and read",
      "Users, groups and permissions, with signed access to each block",
      "Live terminal where you can turn machines off and watch it recover"
    ],
    technologies: ["Python", "FastAPI", "gRPC", "PostgreSQL"],
    githubUrl: "https://github.com/RiveroDeveloper/dfsha"
  },
  {
    id: 5,
    title: "SERENA",
    subtitle: "Advanced Boat Interface System",
    description: "A boat's instruments are scattered around the helm. SERENA brings position, engine, weather and battery into one live screen, next to the controls.",
    image: serena,
    video: serenaVideo,
    features: [
      "Real-time GPS navigation with interactive mapping",
      "Engine diagnostics monitoring (RPM, temperature, oil pressure)",
      "Electrical system monitoring with battery management",
      "Environmental data tracking (temperature, wind, pressure)",
      "Modern glass-morphism UI design with responsive layout",
      "Live data streaming and real-time control commands",
      "Physics-based boat behavior simulation"
    ],
    technologies: ["JavaScript", "Node.js", "Socket.io", "MapLibre"],
    liveUrl: "https://serena-boat-interface.onrender.com/",
    githubUrl: "https://github.com/RiveroDeveloper/boat-ui-interface"
  },
  {
    id: 6,
    title: "Kairon",
    subtitle: "Copy-on-Write File System",
    description: "Saving over a file loses what was there, and full copies waste space. Kairon keeps every version and stores only the pieces that changed.",
    image: kairon,
    video: kaironVideo,
    features: [
      "Copy-on-write blocks shared between versions of a file",
      "Terminal interface that shows which blocks each save wrote or reused",
      "Return to any earlier version without losing the rest",
      "Everything lives inside its own simulated disk",
      "Guided tour of one minute"
    ],
    technologies: ["C++17", "FTXUI", "Linux", "Make"],
    githubUrl: "https://github.com/RiveroDeveloper/kairon"
  },
  {
    id: 7,
    title: "PackTrack",
    subtitle: "Package & Warehouse Monitoring Platform",
    description: "When a package is late, it is hard to tell where it got stuck. PackTrack shows what each warehouse holds, what is on the road, and what is on hold and why.",
    image: packtrack,
    video: packtrackVideo,
    features: [
      "Real-time package tracking with detailed timeline and status history",
      "Interactive warehouse capacity management and analytics",
      "Live flow of packages between warehouses drawn in plain SVG",
      "Printable label with a scannable Code 128 barcode",
      "JWT authentication with role-based access (User / Admin)",
      "NestJS backend with TypeORM and SQLite persistence",
      "Deployed as a combined Nginx + NestJS + Vue container on Render"
    ],
    technologies: ["Vue.js", "TypeScript", "NestJS", "SQLite"],
    liveUrl: "https://packtrack-qxr5.onrender.com/",
    githubUrl: "https://github.com/RiveroDeveloper/package-monitor"
  },
  {
    id: 8,
    title: "SpokenCV",
    subtitle: "Say It, and It Becomes Your CV",
    description: "Talking about your work is easier than facing a blank page. SpokenCV turns what you say into a finished CV, ready to edit and download.",
    image: spokencv,
    video: spokencvVideo,
    features: [
      "Seven sections you can say or type, with an example to start from",
      "Transcription with ElevenLabs, sorted into fields by a model on OpenRouter",
      "Every field stays editable and each recording can be undone",
      "PDF with real, selectable text that hiring software can read",
      "Headings in English or Spanish",
      "The draft is saved in the browser, no account needed"
    ],
    technologies: ["Flutter", "Dart", "ElevenLabs", "OpenRouter"],
    liveUrl: "https://spokencv.web.app",
    githubUrl: "https://github.com/RiveroDeveloper/spoken-cv"
  },
  {
    id: 9,
    title: "CRM LOG",
    subtitle: "Voice Recording MVP",
    description: "Typing notes after every sales call takes time. CRM LOG fills in the prospect's record by voice, one field at a time or all in one go.",
    image: crm,
    video: crmVideo,
    features: [
      "Web Speech API integration for voice recognition",
      "Individual field dictation with microphone controls",
      "Sequential 'Dictate All' functionality for complete data entry",
      "Real-time visual feedback during voice recording sessions",
      "Local development with MySQL database integration",
      "Production deployment on hosting platform",
      "Cross-browser compatibility with Chrome and Edge support"
    ],
    technologies: ["PHP", "JavaScript", "MySQL", "Web Speech API"],
    liveUrl: "https://prospect-audio-filler.onrender.com/",
    githubUrl: "https://github.com/RiveroDeveloper/prospect-audio-filler"
  }
];

function Projects() {
  const titleRef = useRef(null);
  const gridRef = useRef(null);

  useAnimations(() => {
    animateSectionTitle(titleRef);
    animateProjectCards(gridRef);
  });

  return (
    <section id="projects" className={styles.container}>
      <h1 ref={titleRef} className="sectionTitle">Projects</h1>
      <div ref={gridRef} className={styles.projectsContainer}>
        {projectsData.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}

export default Projects;
