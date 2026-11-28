const ContactContainer = ({ src, textContact, alt, href }) => {
  return (
    <section className="flex flex-col">
      <div className="flex items-center gap-4 space-y-5">
        <img className="w-8 mt-3" src={src} alt={alt} />
        <a
          target="_blank"
          rel="noopener noreferrer"
          href={href}
          className="font-bold xl:text-3xl text-white text-xl max-sm:text-[0.875rem]"
        >
          {textContact}
        </a>
      </div>
    </section>
  );
};

export default ContactContainer;
