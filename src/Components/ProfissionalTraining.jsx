const ProfissionalTraining = ({ typeCourse, course, institution }) => {
  return (
    <div className="flex flex-col bg-blackExtraBold p-5 rounded-sm lg:w-60 w-full">
      <span className="text-[0.875rem] uppercase text-grey600 mb-2.5">
        {typeCourse}
      </span>
      <h3 className="faculdade-curso text-[1.125rem] mb-10 flex-1 relative">
        {course}
      </h3>
      <span className="text-[1.125rem] text-grey600">{institution}</span>
    </div>
  );
};

export default ProfissionalTraining;
