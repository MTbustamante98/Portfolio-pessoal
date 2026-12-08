import ParagraphText from "../Components/ParagraphText";
import PersonalInformation from "../Components/PersonalInformation";
import GeneralList from "../Components/GeneralList";

const Experiencia = () => {
  return (
    <section
      className="containerItems xl:gridContainers items-center xl:items-stretch flex flex-col"
      id="experiencia"
    >
      <h2 className="xl:text-9xl text-grey200 uppercase xl:break-all xl:max-w-[6ch] font-bold max-sm:text-5xl sm:text-6xl mb-8">
        Experiência
      </h2>
      <div>
        <ParagraphText>
          Estou iniciando uma carreira profissional como{" "}
          <strong>Desenvolvedor Front End</strong>. Desenvolvo projetos práticos
          e interfaces responsivas como o PomoClock, utilizando tecnologias como{" "}
          <strong>HTML</strong>, <strong>CSS</strong>,{" "}
          <strong>JavaScript</strong>, <strong> React</strong>,{" "}
          <strong>TypeScript</strong>, <strong>Next.js</strong> e ferramentas
          como <strong>Tailwind CSS</strong>, <strong>Git</strong> e{" "}
          <strong>GitHub</strong>.
        </ParagraphText>
        <PersonalInformation
          year="2025-26"
          title="Incluir para cuidar"
          role="Projeto acadêmico"
          description="Projeto incluir para cuidar com foco acadêmico na área da Radiologia, na instituição Senac Brasil, para um projeto integrador da turma 419. O projeto tem o intuito de ajudar pessoas surdas durante sessões de Raio-x, onde elas terão acesso a vídeos auto-explicativos com legendas e fotos ilustrativas do que chamamos de rotinas na radiologia. Desenvolvido utilizando HTML, CSS Modules, JavaScript e React. Site totalmente responsivo para aplicativos web."
        >
          <GeneralList>
            <li className="skillsList">HTML</li>
            <li className="skillsList">CSS Modules</li>
            <li className="skillsList">JavaScript</li>
            <li className="skillsList">React</li>
            <li className="skillsList">UI Design</li>
            <li className="skillsList">UX Design</li>
          </GeneralList>
        </PersonalInformation>
        <PersonalInformation
          year="2025-26"
          title="Projeto Portfólio - Bibiana Filmmaker"
          role="Projeto Freelancer"
          description="Projeto de um portfólio profissional para uma expert em filmagens. Projeto possui diversas páginas, dentre elas, contato, sobre, portfolio. Variadas funcionalidades, esquema de cores contrastantes e layout moderno. Desenvolvido utilizando apenas HTML, JavaScript, React e Tailwind. Site totalmente responsivo para aplicativos web."
        >
          <GeneralList>
            <li className="skillsList">HTML</li>
            <li className="skillsList">Tailwind</li>
            <li className="skillsList">JavaScript</li>
            <li className="skillsList">React</li>
            <li className="skillsList">UI Design</li>
            <li className="skillsList">UX Design</li>
          </GeneralList>
        </PersonalInformation>
        <PersonalInformation
          year="2024-25"
          title="PomoClock"
          role="Projeto Pessoal"
          description="Pequeno projeto de um temporizador pomodoro, com objetivo em ajudar o usuário a obter o maior foco possível em suas atividades. Desenvolvido utilizando apenas HTML, CSS e JavaScript. Site totalmente responsivo para aplicativos web."
        >
          <GeneralList>
            <li className="skillsList">HTML</li>
            <li className="skillsList">CSS</li>
            <li className="skillsList">JavaScript</li>
            <li className="skillsList">UI Design</li>
            <li className="skillsList">UX Design</li>
          </GeneralList>
        </PersonalInformation>
        <PersonalInformation
          year="2024-25"
          title="IP Address Tracker"
          role="Desafio Frontend Mentor"
          description="Aplicação que consome API REST (geo.ipify.org) e exibe 
          localização no mapa. JavaScript, TypeScript, CSS."
        >
          <GeneralList>
            <li className="skillsList">HTML</li>
            <li className="skillsList">CSS</li>
            <li className="skillsList">JavaScript</li>
            <li className="skillsList">UI Design</li>
            <li className="skillsList">UX Design</li>
          </GeneralList>
        </PersonalInformation>
      </div>
    </section>
  );
};

export default Experiencia;
