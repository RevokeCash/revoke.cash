interface Props {
  data: Record<string, unknown> | null;
}

const JsonLd = ({ data }: Props) => {
  if (!data) return null;

  // Escape '<' so string values cannot accidentally close the script tag
  const serialized = JSON.stringify(data).replace(/</g, '\\u003c');

  return (
    // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD needs to be injected using dangerouslySetInnerHTML
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serialized }} />
  );
};

export default JsonLd;
