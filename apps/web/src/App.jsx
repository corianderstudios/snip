import { useEffect, useState } from "react";
import { api } from "./api";
import LinkContainer from "./components/LinkContainer";
import URLInput from "./components/URLInput";
import StatusMessage from "./components/StatusMessage";

export default function App() {
  const [urlValue, setUrlValue] = useState("");
  const [formattedLinks, setFormattedLinks] = useState([]);
  const [status, setStatus] = useState("");
  const message = status === "success" ? "Link created" : "An error occurred";

  useEffect(() => {
    setTimeout(() => {
      setStatus("");
    }, 1500);
  }, [status]);

  const handleCreateURL = async () => {
    setUrlValue("");
    await api
      .createLink(urlValue)
      .then((data) => {
        setFormattedLinks([...formattedLinks, data]);
        setStatus("success");
      })
      .catch(() => setStatus("error"));
  };

  useEffect(() => {
    async function getLinks() {
      const response = await api.listLinks();
      setFormattedLinks([...response]);
    }
    getLinks();
  }, []);

  return (
    <div>
      <h1>Snip</h1>
      <hr />
      <URLInput
        handleCreateURL={handleCreateURL}
        urlValue={urlValue}
        setUrlValue={setUrlValue}
      />
      {status && <StatusMessage message={message} />}
      <LinkContainer
        formattedLinks={formattedLinks}
        setFormattedLinks={setFormattedLinks}
      />
    </div>
  );
}
