import { useEffect, useState } from "react";
import { api } from "./api";
import LinkContainer from "./components/LinkContainer";
import URLInput from "./components/URLInput";

const normalizeData = (data) => {
  return {
    id: data.id,
    shortUrl: data.shortUrl,
  };
};

export default function App() {
  const [urlValue, setUrlValue] = useState("");
  const [formattedLinks, setFormattedLinks] = useState([]);

  const handleCreateURL = async () => {
    setUrlValue("");
    await api.createLink(urlValue).then((data) => {
      setFormattedLinks([...formattedLinks, data]);
    });
  };

  useEffect(() => {
    async function getLinks() {
      const response = await api.listLinks();
      setFormattedLinks(response.map(normalizeData));
    }
    getLinks();
  }, []);

  return (
    <div>
      <h1 className="links-title">Snip</h1>
      <URLInput
        handleCreateURL={handleCreateURL}
        urlValue={urlValue}
        setUrlValue={setUrlValue}
      />
      <LinkContainer
        formattedLinks={formattedLinks}
        setFormattedLinks={setFormattedLinks}
      />
    </div>
  );
}
