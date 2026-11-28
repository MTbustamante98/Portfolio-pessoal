import ContactContainer from "../Components/ContactContainer";

const Footer = () => {
  return (
    <footer className="bg-blackExtraBold" id="contato">
      <div className="max-w-360 xl:pt-30 xl:pl-5 xl:pr-5 xl:pb-15 mx-auto lg:grid lg:grid-cols-2 xl:gap-60 items-center flex flex-col max-sm:p-8 sm:p-8">
        <p className="xl:text-2xl xl:text-left text-grey500 text-xl text-center lg:max-w-[35ch] xl:max-w-full">
          Estou disponível para novos projetos no momento. Entre em contato
          comigo e marcamos uma conversa.
        </p>
        <div className="xl:mt-0 mt-8 ml-8">
          <ContactContainer
            src="src/assets/email-icon.svg"
            textContact="mtbustamante98@gmail.com"
          />
          <ContactContainer
            src="src/assets/whats-icon.svg"
            textContact="+55 51 98051-5479"
            href="https://w.app/9qoxqu"
          />
          <ContactContainer
            src="src/assets/linkedin-icon.svg"
            textContact="Linkedin: Matheus Bustamante"
            href="https://www.linkedin.com/in/matheus-bustamante-76a173168/"
          />
          <ContactContainer
            src="src/assets/github-icon.svg"
            textContact="MTbustamante98"
            href="https://github.com/MTbustamante98"
          />
          <ContactContainer
            src="src/assets/vercel-icon.svg"
            textContact="Vercel: Matheus Bustamante"
            href="https://vercel.com/matheus-bustamantes-projects"
          />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
