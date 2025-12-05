import Job from "./Job";
const Jobs = () => {
  return (
    <div className="container jobs">
      <Job
        className="red-card"
        title="Full Time sales Associate - Sydney Boutique"
        contractType="CDI"
        country="Australie"
        city="Sydney"
      />
      <Job
        className="green-card"
        title="Agent de sécurité - Pantin"
        contractType="CDI"
        country="France"
        city="Pantin"
      />
      <Job
        className="yellow-card"
        title="Responsable d'Atelier (H/F)"
        contractType="CDD"
        country="France"
        city="Paris"
      />
      <Job
        className="blue-card"
        title="Chef de Projets"
        contractType="CDD"
        country="France"
        city="Paris"
      />
      <Job
        className="pink-card"
        title="Développeur React.js"
        contractType="CDI"
        country="France"
        city="Paris"
      />
      <Job
        className="red-card"
        title="Sales Associate Stockholm"
        contractType="CDI"
        country="Suède"
        city="Stockholm"
      />
      <Job
        className="green-card"
        title="Vendeur/se - Crans Montana"
        contractType="CDI"
        country="Suisse"
        city="Crans-Montana"
      />
      <Job
        className="yellow-card"
        title="CRM & Data quality Analyst"
        contractType="CDD"
        country="USA"
        city="New York"
      />
      <Job
        className="blue-card"
        title="Infirmier (H/F)"
        contractType="CDI"
        country="France"
        city="Boulogne-Sur-Mer"
      />
    </div>
  );
};

export default Jobs;
