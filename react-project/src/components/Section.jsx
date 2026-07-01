export default function Section({title, children, ...SectionProps}) {
    return (
        <section {...SectionProps}>
            <h2 className="section-title">{title}</h2>
            {children}
        </section>
    );

}