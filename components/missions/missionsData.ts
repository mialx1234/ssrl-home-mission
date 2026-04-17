export type Mission = {
  sidebarTitle: string;
  title: string;
  subtitle: string;
  overviewTitle?: string;
  overview?: string;
  statusTitle?: string;
  status?: string;
  extraParagraph?: string;
  image: string;
  imageAlt: string;
};

export const missions: Mission[] = [
  {
    sidebarTitle: "SPOC MISSION",
    title: "SPOC",
    subtitle: "Spectral Ocean Color Satellite",
    overviewTitle: "Mission Overview",
    overview:
      "Funded through NASA’s USIP in 2016, SPOC monitors coastal ecosystems using a 16-band adjustable multispectral imager. It quantifies vegetation health and ocean productivity between 433 and 866 nm.",
    statusTitle: "Current Status",
    status:
      "Launched to the ISS in 2020. Deployment utilized the Japanese Experiment Module (JEM) Robotic Manipulator System.",
    image: "/images/SPOC_patch.png",
    imageAlt: "SPOC Patch",
  },
  {
    sidebarTitle: "MOCI MISSION",
    title: "MOCI",
    subtitle: "Multi-view On-board Computational Imager",
    overviewTitle: "Mission Overview",
    overview:
      "MOCI performs near real-time Structure from Motion (SfM) at a landscape scale. It produces 3D Digital Surface Models (DSM) on board, acting as a proof-of-concept for high-performance space processing.",
    statusTitle: "Current Status",
    status:
      "Winner of the AFRL University Nanosatellite Program. Currently in Phase B with expected delivery in Q2 2025.",
    image: "/images/MOCI_patch.png",
    imageAlt: "MOCI Patch",
  },
  {
    sidebarTitle: "MEMESAT-1",
    title: "MEMESat-1",
    subtitle: "Mission for Education and Multimedia Engagement",
    overviewTitle: "Mission Overview",
    overview:
      "A non-profit funded 2U satellite designed for K-12 STEM outreach. MEMESat-1 allows users to send memes directly to the satellite to engage students with radio systems and space technology.",
    extraParagraph:
      "Subsystems are designed in-house by undergraduates, following NASA design principles to create unique learning experiences.",
    image: "/images/MEMESAT-1.png",
    imageAlt: "MEMESat Patch",
  },
  {
    sidebarTitle: "COSMO",
    title: "COSMO",
    subtitle: "Center for Orbital Satellite Mission Operations",
    overviewTitle: "Mission Overview",
    overview:
      "COSMO serves as the communications hub for the SSRL, overseeing ground station operations from our on-campus rotator installation.",
    extraParagraph:
      "Current work focuses on ground station validation and mission radio support for MOCI and MEMESat-1 through radiation pattern testing and GNURadio development.",
    image: "/images/Cosmo_patch.png",
    imageAlt: "COSMO Patch",
  },
  {
    sidebarTitle: "LEARNSAT",
    title: "LEARNSat",
    subtitle: "Low-Entry Accessible Research Network",
    overviewTitle: "Mission Overview",
    overview:
      "LEARNSat provides affordable CubeSat kits and curriculum for high school students. It enables suborbital missions via weather balloons, paired with an e-learning platform.",
    extraParagraph:
      "The goal is to inspire innovation in fields that K-12 institutions often lack resources to explore.",
    image: "/images/LEARNSat_MissionPatch.png",
    imageAlt: "LEARNSat Patch",
  },
];

export const researchItems = [
  "Custom environmental sensors",
  "Earth-based remote sensing",
  "GPU-based onboard computing",
  "Feature detection algorithms",
  "Neural network object tracking",
  "Multi-node interconnectivity",
  "Quantum cyber security",
];