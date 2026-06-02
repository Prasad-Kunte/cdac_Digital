import { Link } from "react-router-dom";
import {
  Cpu,
  Activity,
  Database,
  Server,
  Shield,
  Network,
} from "lucide-react";
import '../components/Home.css'

export default function Home() {
  const features = [
    {
      icon: <Cpu size={40} />,
      title: "Real-Time Monitoring",
      desc: "Monitor CPU, RAM, Storage and network performance across all infrastructure."
    },
    {
      icon: <Network size={40} />,
      title: "Digital Twin Visualization",
      desc: "Interactive 3D representation of servers, racks and connected systems."
    },
    {
      icon: <Database size={40} />,
      title: "Data Analytics",
      desc: "Analyze system trends, bottlenecks and resource utilization."
    },
    {
      icon: <Activity size={40} />,
      title: "Predictive Insights",
      desc: "Detect anomalies and forecast failures before they occur."
    },
    {
      icon: <Server size={40} />,
      title: "Infrastructure Management",
      desc: "Manage physical and virtual assets from a unified dashboard."
    },
    {
      icon: <Shield size={40} />,
      title: "System Health",
      desc: "Track uptime, alerts and service availability in real time."
    }
  ];

  return (
    <div className="cyber-home">
      {/* HERO */}

      <section className="hero-section">
        <div className="hero-content">
          <span className="badge">
            CDAC Digital Twin Platform
          </span>

          <h1>
            Monitor Your Infrastructure
            <span> In Real-Time</span>
          </h1>

          <p>
            A next-generation Digital Twin platform for visualizing,
            monitoring and managing servers, networks and enterprise
            infrastructure through immersive 3D experiences.
          </p>

          <div className="hero-buttons">
            <Link
              to="/digital-twin"
              className="primary-btn"
            >
              Launch Digital Twin
            </Link>

            <button className="secondary-btn">
              Learn More
            </button>
          </div>
        </div>

        <div className="hero-glow"></div>
      </section>

      {/* STATS */}

      <section className="stats-section">
        <div className="stat-card">
          <h2>10+</h2>
          <p>Servers Monitored</p>
        </div>

        <div className="stat-card">
          <h2>24/7</h2>
          <p>Real-Time Tracking</p>
        </div>

        <div className="stat-card">
          <h2>99.99%</h2>
          <p>System Visibility</p>
        </div>

        <div className="stat-card">
          <h2>3D</h2>
          <p>Interactive Environment</p>
        </div>
      </section>

      {/* FEATURES */}

      <section className="features-section">
        <h2>Core Features</h2>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div
              key={index}
              className="feature-card"
            >
              <div className="feature-icon">
                {feature.icon}
              </div>

              <h3>{feature.title}</h3>

              <p>{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}

      <section className="cta-section">
        <h2>Experience the Future of Infrastructure Monitoring</h2>

        <p>
          Navigate through your servers, monitor live metrics and
          manage systems from a fully interactive digital twin.
        </p>

        <Link
          to="/digital-twin"
          className="cta-btn"
        >
          Enter Control Center
        </Link>
      </section>
    </div>
  );
}