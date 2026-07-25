const SectionWrapper = (Component: any, idName: string) =>
  function HOC() {
    return (
      <section className="paddingX max-w-7xl mx-auto relative z-0">
        <span id={idName}>&nbsp;</span>
        <Component />
      </section>
    );
  };

export default SectionWrapper;
