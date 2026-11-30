import Link from "./Link";

export default function LinkContainer({ formattedLinks, setFormattedLinks }) {
  if (formattedLinks.length === 0) {
    return (
      <p className="links-empty">
        Paste a link above to create your first short link.
      </p>
    );
  }

  return (
    <div className="links-heading">
      <h3 className="links-title">
        Your Links <span className="links-count">{formattedLinks.length}</span>
      </h3>
      <div>
        {formattedLinks.map((link) => (
          <Link key={link.id} setFormattedLinks={setFormattedLinks} {...link} />
        ))}
      </div>
    </div>
  );
}
