function Contacto(){
  return (
    <div className="container">
      <h2>Contacto</h2>
      <p>¿Dudas? Escribí a <strong>recetas@reactrouter.local</strong></p>
      <p className="center" style={{marginTop:20}}>
        <a className="btn" href="mailto:recetas@reactrouter.local">Enviar correo</a>
      </p>
    </div>
  );
}

export default Contacto;
