import Foto_Eu from "../assets/foto-eu-edit.jpg";

const Main = () => {
  return (
    <main className="containerItems lg:gridContainers items-center flex flex-col">
      <img
        className="hidden md:block md:w-80 xl:w-auto"
        src={Foto_Eu}
        alt="Foto de Matheus Bustamante"
      />
      <div className="xl:mt-0 mt-8 md:mt-20">
        <h1 className="xl:text-7xl lg:text-left mb-8 font-bold relative max-sm:text-4xl sm:text-5xl md:text-6xl text-center">
          Desenvolvedor <br /> Front End & <br /> UX/UI Design
        </h1>
        <p className="text-2xl lg:text-left max-sm:text-xl text-center text-blackLight">
          Localizado em Porto Alegre
        </p>
      </div>
    </main>
  );
};

export default Main;
