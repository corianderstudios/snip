import { api } from "../api";

import { IoCopyOutline } from "react-icons/io5";
import { FaRegTrashCan } from "react-icons/fa6";

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

export default function Link({
  id,
  shortUrl,
  createdAt,
  url,
  setFormattedLinks,
}) {
  const handleDeleteLink = async (id) => {
    try {
      await api.deleteLink(id);
      setFormattedLinks((prev) => prev.filter((link) => link.id !== id));
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <li className="link-row">
      <div className="link-main">
        <a className="link-url">{url}</a>
        <span className="link-date">Created {formatDate(createdAt)}</span>
      </div>

      <a
        href={shortUrl}
        target="_blank"
        rel="noreferrer"
        className="link-short"
      >
        {shortUrl.replace(/^https?:\/\//, "")}
      </a>
      <div className="link-actions">
        <button className="icon-button">
          <IoCopyOutline />
        </button>
        <button className="icon-button" onClick={() => handleDeleteLink(id)}>
          <FaRegTrashCan />
        </button>
      </div>
    </li>
  );
}
