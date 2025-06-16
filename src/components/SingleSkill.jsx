const SingleSkill = ({ skill }) => {
  const Icon = skill.icon;

  return (
    <div className="flex flex-col items-center gap-2 p-3 rounded-lg hover:bg-zinc-700 transition duration-200">
     {skill.icon}
      <p className="text-sm font-semibold uppercase text-gray-100">{skill.name}</p>
    </div>
  );
};

export default SingleSkill;
