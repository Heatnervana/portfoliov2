// One stop on the board: the scene shows at the top, and the text sits in a page column below it.
// A stop that changes its content passes a different view for each, so the text fades in again.
export const Stop = ({ id, name, level = "h2", title, titleRef, view, top, className = "", children }) => {
  const Heading = level;
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="stop">
      <div data-panel className="stop-panel">
        <div key={view} className={`stop-inner ${view ? "stop-swap" : ""} ${className}`}>
          {top}
          <Heading
            id={`${id}-title`}
            ref={titleRef}
            tabIndex={titleRef ? -1 : undefined}
            className="stop-title"
          >
            {name && <span className="board-name">{name}: </span>}
            {title}
          </Heading>
          {children}
        </div>
      </div>
    </section>
  );
};
