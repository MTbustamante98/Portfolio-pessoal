const PersonalInformation = ({ year, title, role, description, children }) => {
  return (
    <div className="decoration grid grid-cols-2 gap-y-2.5 gap-x-5 p-5 bg-whiteSmoke mb-5 rounded-[0.3rem] relative max-sm:flex max-sm:flex-col">
      <span className="yearClassExperience xl:top-5.5 xl:-left-25 text-blackLight text-[0.875rem] text-right w-20 absolute font-medium lg:left-220 max-sm:left-60 md:left-155">
        {year}
      </span>
      <h3 className="text-[1.125rem] font-bold">{title}</h3>
      <span className="text-[1.125rem] font-bold">{role}</span>
      <p className="text-[0.875rem] leading-relaxed text-blackLight">
        {description}
      </p>
      {children}
    </div>
  );
};

export default PersonalInformation;
