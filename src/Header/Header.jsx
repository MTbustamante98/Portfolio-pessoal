import Marca from "../assets/marca.svg?react";
import LinkHeader from "./LinkHeader";

const Header = () => {
  return (
    <div className="w-full bg-blackBold">
      <header className="flex justify-between items-center containerItems">
        <img className="xl:w-auto xl:h-auto max-sm:w-30 max-sm:h-30 sm:w-40 sm:h-40" src={Marca} alt="Marca" />
        <nav className="flex flex-wrap gap-2.5 justify-center ">
          <LinkHeader />
        </nav>
      </header>
    </div>
  );
};

export default Header;
