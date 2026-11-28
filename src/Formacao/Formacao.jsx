import ProfissionalTraining from "../Components/ProfissionalTraining";

const Formacao = () => {
  return (
    <section className="bg-blackBold text-white" id="formacao">
      <div className="trainingFormation max-w-360 lg:py-30 lg:px-5 lg:mx-auto xl:gridContainers relative flex flex-col items-center xl:items-stretch py-10 px-5">
        <h2 className="xl:text-9xl xl:mb-0 text-blackExtraBold uppercase xl:break-all xl:max-w-[6ch] font-bold text-5xl md:text-6xl mb-8">
          Formação
        </h2>
        <div className="flex flex-col items-center">
          <p className="text-2xl max-w-[50ch] mb-15 text-grey600 max-sm:text-xl max-sm:max-w-[35ch]">
            Possuo como experiência, certificados de cursos livres de{" "}
            <strong>HTML</strong>, <strong>CSS</strong> e{" "}
            <strong>JavaScript</strong> do professor{" "}
            <strong>Gustavo Guanabara</strong>, na plataforma Curso em Video.
            Além disso, detenho certificados de cursos de{" "}
            <strong>desenvolvimento web front-end</strong> na plataforma online,
            de curso livre, da <strong>Origamid</strong>, do professor{" "}
            <strong>André</strong>.
          </p>
          <div className="training flex flex-wrap gap-4 mb-15 lg:justify-center">
            {" "}
            <ProfissionalTraining
              typeCourse="Curso livre"
              course="HTML/CSS"
              institution="Origamid"
            />
            <ProfissionalTraining
              typeCourse="Curso livre"
              course="JavaScript"
              institution="Origamid"
            />
            <ProfissionalTraining
              typeCourse="Curso livre"
              course="React"
              institution="Origamid"
            />
            <ProfissionalTraining
              typeCourse="Curso livre"
              course="TypeScript"
              institution="Origamid"
            />
            <ProfissionalTraining
              typeCourse="Curso livre"
              course="React com TypeScript(TSX)"
              institution="Origamid"
            />
            <ProfissionalTraining
              typeCourse="Curso livre"
              course="Next.JS"
              institution="Origamid"
            />
            <ProfissionalTraining
              typeCourse="Curso livre"
              course="HTML/CSS"
              institution="Curso em vídeo"
            />
            <ProfissionalTraining
              typeCourse="Curso livre"
              course="JavaScript"
              institution="Curso em vídeo"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Formacao;
