import Script from "next/script";

interface SchemaOrgProps {
  schema: object | object[];
}

/**
 * Componente para adicionar Schema.org (JSON-LD) às páginas
 */
export function SchemaOrg({ schema }: SchemaOrgProps) {
  const schemaArray = Array.isArray(schema) ? schema : [schema];

  return (
    <>
      {schemaArray.map((schemaItem, index) => (
        <Script
          key={index}
          id={`schema-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schemaItem),
          }}
        />
      ))}
    </>
  );
}
