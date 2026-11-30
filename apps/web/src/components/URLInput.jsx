export default function URLInput({ handleCreateURL, urlValue, setUrlValue }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    setUrlValue("");
    handleCreateURL(urlValue);
  };

  return (
    <form className="shorten-form" onSubmit={handleSubmit}>
      <input
        id="short-url"
        className="shorten-input"
        required
        type="url"
        placeholder="Paste a long url"
        value={urlValue}
        onChange={(e) => setUrlValue(e.target.value)}
      />
      <button type="submit" className="shorten-button">
        + shorten link
      </button>
    </form>
  );
}
