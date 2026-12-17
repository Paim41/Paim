"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Credential } from "@/lib/credentials/catalog";
import { previewUrl, readablePreviews } from "@/lib/credentials/catalog";

export function CredentialViewer({ credential }: { credential: Credential }) {
  const pages = readablePreviews(credential);
  const [page, setPage] = useState(0);
  const [failed, setFailed] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const setPageSafe = (next: number) => { setFailed(false); setPage(Math.max(0, Math.min(next, pages.length - 1))); };
  const close = () => dialog.current?.close();
  const preview = pages[page];
  return <section className="credential-preview-section" aria-label="Certificate preview">
    <div className="credential-preview-toolbar"><h2>Credential preview</h2><button ref={opener} type="button" className="light-button" onClick={() => dialog.current?.showModal()} disabled={!preview || failed}>Enlarge preview</button></div>
    <div className="credential-preview-frame">{preview && !failed ? <Image key={preview} src={previewUrl(preview)} alt={`${credential.title}, page ${page + 1} of ${pages.length}`} width={1400} height={1000} unoptimized onLoad={(event) => { event.currentTarget.dataset.loaded = ""; }} onError={() => setFailed(true)} priority/> : <p>Preview unavailable.</p>}</div>
    {pages.length > 1 && <div className="credential-page-controls"><button type="button" onClick={() => setPageSafe(page - 1)} disabled={page === 0}>Previous page</button><span aria-live="polite">Page {page + 1} of {pages.length}</span><button type="button" onClick={() => setPageSafe(page + 1)} disabled={page === pages.length - 1}>Next page</button></div>}
    <dialog aria-label="Enlarged credential preview" className="credential-preview-dialog" ref={dialog} onClose={() => opener.current?.focus()} onClick={(event) => { if (event.target === dialog.current) close(); }}><div className="credential-dialog-content"><div className="credential-dialog-top"><span>Page {page + 1} of {pages.length}</span><button type="button" onClick={close} aria-label="Close enlarged preview">Close</button></div>{preview && !failed ? <Image key={preview} src={previewUrl(preview)} alt={`${credential.title}, enlarged page ${page + 1}`} width={1400} height={1000} unoptimized/> : <p>Preview unavailable.</p>}{pages.length > 1 && <div className="credential-page-controls"><button type="button" onClick={() => setPageSafe(page - 1)} disabled={page === 0}>Previous page</button><button type="button" onClick={() => setPageSafe(page + 1)} disabled={page === pages.length - 1}>Next page</button></div>}</div></dialog>
  </section>;
}
