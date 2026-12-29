import "../assets/styles/Publications.scss";

interface Publication {
  title: string;
  authors: string;
  venue: string;
  year: number;
  url?: string;
}

// Add papers here, newest first. The "no publications" line disappears once there is one.
const publications: Publication[] = [];

function Publications() {
  return (
    <div className="items-container" id="publications">
      <h1>Publications</h1>
      {publications.length === 0 ? (
        <p>No publications yet. New papers will be listed here.</p>
      ) : (
        <ul className="publication-list">
          {publications.map(({ title, authors, venue, year, url }) => (
            <li key={title}>
              <h3>
                {url ? (
                  <a href={url} target="_blank" rel="noreferrer">
                    {title}
                  </a>
                ) : (
                  title
                )}
              </h3>
              <p>{authors}</p>
              <p>
                {venue}, {year}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Publications;
