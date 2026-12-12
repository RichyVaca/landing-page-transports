import {
  MDBContainer,
  MDBIcon,
} from "mdb-react-ui-kit";

const Routes = () => {
  return (
    <section id="rutas" className="section mv-routes">
      <MDBContainer>
        <div className="text-center">
          <p className="eyebrow eyebrow--light">Cobertura</p>
          <h2 className="section-title">Rutas de traslado</h2>
          <p className="mv-routes__lead mx-auto mb-4" style={{ maxWidth: "600px" }}>
            Cobertura en toda la república mexicana. Consulta la cobertura de tu destino y coordinamos la ruta.
          </p>
          <a
            href="#contacto"
            className="btn btn-accent btn-lg rounded-pill px-4"
          >
            Cotizar mi ruta
            <MDBIcon fas icon="arrow-right" className="ms-2" />
          </a>
        </div>
      </MDBContainer>
    </section>
  );
};

export default Routes;
