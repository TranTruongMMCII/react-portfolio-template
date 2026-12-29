import "../assets/styles/Publications.scss";

interface Publication {
  title: string;
  authors: string;
  venue: string;
  year: number;
  url?: string;
}

// Add papers here, newest first. The "no publications" line disappears once there is one.
const publications: Publication[] = [
  {
    title: "Digital forensic analysis of Dropbox on Windows 10 devices",
    authors: "Văn Thiên Hoàng, Trần Văn Đan Trường, Đặng Văn Thành Nhân",
    venue:
      "Ho Chi Minh City University of Education Journal of Science (in Vietnamese), 20(7), 1180-1189",
    year: 2023,
    url: "https://doi.org/10.54607/hcmue.js.20.7.3616(2023)",
  },
];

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
