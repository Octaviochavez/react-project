const Projects = () => {
  return (
    <section id="projects" className="p-5 text-center">
      <h2>Proyectos</h2>
      <p>Estos son algunos de mis proyectos destacados</p>
      <div className="d-flex justify-content-center gap-3 flex-wrap">
        <div className="card p-3" style={{ width: "18rem" }}>
          <h5>Proyecto 1</h5>
          <p>Descripción breve del proyecto 1.</p>
        </div>
        <div className="card p-3" style={{ width: "18rem" }}>
          <h5>Proyecto 2</h5>
          <p>Descripción brece del proyecto 2.</p>
        </div>
      </div>
    </section>
  );
};
export default Projects;
