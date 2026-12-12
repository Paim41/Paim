import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CredentialViewer } from "@/components/credentials/CredentialViewer";
import { readCatalog } from "@/lib/credentials/source";

export const dynamicParams = false;
export function generateStaticParams() { return readCatalog().credentials.map(({ id }) => ({ id })); }
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const credential = readCatalog().credentials.find((item) => item.id === id);
  return { title: credential ? `${credential.title} | PAIM Credentials` : "Credential not found | PAIM" };
}

export default async function CredentialDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const credential = readCatalog().credentials.find((item) => item.id === id);
  if (!credential) notFound();
  return <div className="site-shell credential-detail-page"><SiteHeader/><main className="interior-main"><Link className="credential-back" href="/credentials">Back to Credentials</Link><header className="credential-detail-intro"><p className="credential-type">{credential.credentialKind === "badge" ? "Digital badge" : credential.credentialSubtype ? "Professional certificate" : "Certificate"}</p><h1>{credential.title}</h1><p>Issued by {credential.issuer}</p></header><CredentialViewer credential={credential}/><section className="credential-facts" aria-label="Credential details"><h2>Details</h2><dl><div><dt>Issuer</dt><dd>{credential.issuer}</dd></div>{credential.platform && <div><dt>Learning platform</dt><dd>{credential.platform}</dd></div>}{credential.issuedOn && <div><dt>Issued</dt><dd>{credential.issuedOn}</dd></div>}{credential.category && <div><dt>Category</dt><dd>{credential.category}</dd></div>}{credential.credentialId && <div><dt>Credential ID</dt><dd>{credential.credentialId}</dd></div>}</dl>{credential.credentialUrl && <a className="primary-button credential-verify" href={credential.credentialUrl} target="_blank" rel="noopener noreferrer">Open verification link</a>}</section></main><SiteFooter/></div>;
}
