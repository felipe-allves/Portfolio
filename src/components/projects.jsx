import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Bot Analyzer",
    description: "Plataforma de análise de código JavaScript com gamificação. Sistema de pontos por análises e tracking de evolução.",
    tags: ["React", "Vite", "Node.js", "Express", "Google Gemini AI"],
    image: "/botanalyzer.png",
    status: "finalizado",
    liveUrl: "https://botanalyzer.netlify.app",
    repoUrl: "https://github.com/felipe-allves/bot_analyzer",
  },
  {
    title: "PaletaMestre",
    description: "Gerador de paletas de cores harmoniosas para designers e desenvolvedores. Sistema de travamento de cor e exportação.",
    tags: ["React 19", "Vite", "Tailwind CSS", "Context API"],
    image: "/paletamestre.png",
    status: "finalizado",
    liveUrl: "https://paletamestre.netlify.app",
    repoUrl: "https://github.com/felipe-allves/PaletaMestre",
  },
  {
    title: "DoceDelicia",
    description: "Site institucional da Doce Delícia, uma confeitaria artesanal fictícia com foco em apresentar produtos, especialidades, história e canais de contato",
    tags: ["React JS", "CSS3", "HTML5", "Vite"],
    image: "/docedelicia.png",
    status: "finalizado",
    liveUrl: "https://docedeliciaa.netlify.app",
    repoUrl: "https://github.com/felipe-allves/DoceDelicia-Confeitaria-Artesanal-em-React",
  },
  {
    title: "ShowLinks",
    description: "Projeto feito para guardar links que muitas vezes quer reutilizar mas acaba perdendo ele, este projeto serve para guardar os links de uma forma onde não irá perder",
    tags: ["React Native", "Expo"],
    image: "/showlinks.png",
    status: "Em andamento",
    repoUrl: "https://github.com/felipe-allves/ShowLinks"
  },
  {
    title: "CodeSmap",
    description: "Aprenda e prático com o CodeSnap. O clique certo para dominar a programação",
    tags: ["HTML", "CSS", "JavaScript"],
    image: "/codesmap.png",
    status: "Em andamento",
    liveUrl: "https://codesmap.netlify.app",
    repoUrl: "https://github.com/felipe-allves/CodeSnap#codesnap"
  },
];

const statusLabels = {
  manutencao: "Manutenção",
  finalizado: "Finalizado",
  "em andamento": "Em andamento",
};

const statusColors = {
  manutencao: { backgroundColor: "rgba(250, 204, 21, 0.14)", color: "#facc15", borderColor: "rgba(250, 204, 21, 0.45)" },
  finalizado: { backgroundColor: "rgba(74, 222, 128, 0.14)", color: "#4ade80", borderColor: "rgba(74, 222, 128, 0.45)" },
  "em andamento": { backgroundColor: "rgba(96, 165, 250, 0.14)", color: "#60a5fa", borderColor: "rgba(96, 165, 250, 0.45)" },
};

const normalizeStatus = (status = "") =>
  status
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase()
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ");

const Projects = () => {
  return (
    <section id="projects" className="projects-section">
      <div className="projects-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="projects-header"
        >
          <h2 className="projects-title">
            Meus <span>Projetos</span>
          </h2>
          <p className="projects-description">
            Projetos complexos, hospedados e funcionais que demonstram minhas habilidades.
          </p>
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, index) => {
            const status = normalizeStatus(project.status);
            const statusColor = statusColors[status] ?? {
              backgroundColor: "rgba(148, 163, 184, 0.14)",
              color: "#cbd5e1",
              borderColor: "rgba(148, 163, 184, 0.45)",
            };

            return (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="project-card"
            >
              <div className="project-image-wrapper">
                <img
                  src={project.image}
                  alt={project.title}
                  className="project-image"
                />
                <div className="project-image-overlay" />
              </div>
              
              <div className="project-content">
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", marginBottom: "12px", flexWrap: "wrap" }}>
                  <h3 className="project-title" style={{ margin: 0 }}>
                    {project.title}
                  </h3>
                  <span
                    style={{
                      ...statusColor,
                      padding: "5px 10px",
                      border: `1px solid ${statusColor.borderColor}`,
                      borderRadius: "999px",
                      fontSize: "0.75rem",
                      fontWeight: 600,
                      lineHeight: 1.2,
                      whiteSpace: "nowrap",
                      display: "inline-flex",
                      alignItems: "center",
                    }}
                  >
                    {statusLabels[status] ?? project.status ?? "Status não definido"}
                  </span>
                </div>
                <p className="project-description">
                  {project.description}
                </p>
                
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="project-tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="project-links">
                  {status !== "em andamento" && project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      <ExternalLink size={16} />
                      Ver Site
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      <Github size={16} />
                      {status === "em andamento" ? "Acompanhar no GitHub" : "Código"}
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
