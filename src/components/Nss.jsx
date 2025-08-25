import React, { useState, useEffect } from "react";

const nccImages = [
  "https://mgmudupi.ac.in/images/NCC.jpg",
  "https://mgmudupi.ac.in/images/NCC1.jpg",
  "https://mgmudupi.ac.in/images/NCC2.jpg",
  "https://mgmudupi.ac.in/images/NCC3.jpg",
  "https://mgmudupi.ac.in/images/NCC4.jpg",
  "https://mgmudupi.ac.in/images/NCC5.jpg",
  "https://mgmudupi.ac.in/images/NCC6.jpg",
];

const rangerImages = ["https://mgmudupi.ac.in/images/Rangers1.jpg"];
const nssImages = ["https://mgmudupi.ac.in/images/NCC6.jpg"];
const roversImages = ["https://mgmudupi.ac.in/images/Rangers1.jpg"];

const tabsData = [
  {
    label: "NCC (National Cadet Corps)",
    value: "ncc",
    color: "#2563EB",
    content: (
      <ul>
        <li><strong>Wings Offered:</strong> Army and Naval wings for boys and girls.</li>
        <li><strong>Benefits:</strong> NCC "C" certificate grants extra credits for education and jobs.</li>
        <li><strong>Activities:</strong> Parades, training camps, adventurous national camps, Republic Day and Kargil Vijay Diwas events.</li>
        <li><strong>Community Engagement:</strong> Vaccination drives, crime prevention, ecosystem restoration, and Yoga Day.</li>
        <li><strong>Other Highlights:</strong> NCC band and cadet participation to promote discipline and patriotism.</li>
        <li><strong>Focus:</strong> Builds discipline, leadership, patriotism, and physical fitness.</li>
      </ul>
    ),
    images: nccImages,
  },
  {
    label: "NSS (National Service Scheme)",
    value: "nss",
    color: "#16A34A",
    content: (
      <ul>
        <li><strong>Motto:</strong> "Not Me But You"</li>
        <li><strong>Purpose:</strong> Instills social responsibility through voluntary service.</li>
        <li><strong>Key Activities:</strong> Awareness programs, cleaning drives, plantation, blood donation, health, and literacy camps.</li>
        <li><strong>Annual Camps:</strong> Community service, health checkups, voter and Covid-19 awareness.</li>
        <li><strong>Village Adoption:</strong> Sustained community development initiatives.</li>
        <li><strong>Other Programs:</strong> Workshops, youth parliaments, personality development, and national recognitions.</li>
      </ul>
    ),
    images: nssImages,
  },
  {
    label: "MGM Rangers",
    value: "rangers",
    color: "#7C3AED",
    content: (
      <ul>
        <li><strong>Founded:</strong> 1996</li>
        <li><strong>Focus:</strong> Girls' wing fostering self-discipline, cooperation, and leadership.</li>
        <li><strong>Activities:</strong> Camps, blood donation, tree plantation, cleaning drives, and anti-drug rallies.</li>
        <li><strong>Training:</strong> First aid, mapping, compass reading, and leadership skills.</li>
        <li><strong>Note:</strong> Rangers maintain their own equipment, demonstrating self-reliance.</li>
      </ul>
    ),
    images: rangerImages,
  },
  {
    label: "Rovers",
    value: "rovers",
    color: "#F59E0B",
    content: (
      <ul>
        <li><strong>Complementary to Rangers:</strong> Focused on boys’ leadership and volunteerism.</li>
        <li><strong>Activities:</strong> Social service, survival training, leadership camps, blood donation, and tree plantation.</li>
        <li><strong>Skills:</strong> First aid, event organization, merit badges, and scouting.</li>
        <li><strong>Contribution:</strong> Active role in college events and community service.</li>
      </ul>
    ),
    images: roversImages,
  },
];

function Carousel({ images }) {
  const [index, setIndex] = useState(0);
  
  useEffect(() => {
    if (!images || images.length === 0) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [images]);
  
  if (!images?.length) return null;
  
  return (
    <div style={{ marginBottom: "1rem" }}>
      <img src={images[index]} alt={`Slide ${index + 1}`} style={{ width: "100%", height: "auto", borderRadius: "8px" }} />
    </div>
  );
}

export default function NssTabs() {
  const [activeTab, setActiveTab] = useState(tabsData[0].value);

  const activeContent = tabsData.find((tab) => tab.value === activeTab);

  return (
    <div style={{ maxWidth: 700, margin: "auto", fontFamily: "Arial, sans-serif" }}>
      <div style={{ display: "flex", justifyContent: "center", gap: 12, marginBottom: 24 }}>
        {tabsData.map(({ label, value, color }) => (
          <button
            key={value}
            onClick={() => setActiveTab(value)}
            style={{
              cursor: "pointer",
              padding: "10px 20px",
              fontWeight: activeTab === value ? "700" : "500",
              color: activeTab === value ? "white" : color,
              backgroundColor: activeTab === value ? color : "transparent",
              border: `2px solid ${color}`,
              borderRadius: 6,
              transition: "all 0.3s ease",
            }}
          >
            {label}
          </button>
        ))}
      </div>
      {activeContent && (
        <>
          <Carousel images={activeContent.images} />
          <div style={{ fontSize: "1rem", color: "#333" }}>
            {activeContent.content}
          </div>
        </>
      )}
    </div>
  );
}
