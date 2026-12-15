import type { Metadata } from "next";
import { legalDocuments } from "./legal-content";
import { previousLegalDocuments } from "./legal-history";
import { october2026LegalDocuments } from "./legal-history-2026-10-08";
import { october19LegalDocuments } from "./legal-history-2026-10-19";
import { october21TermsDocument } from "./legal-history-2026-10-21";
import type { LegalDocument, LegalDocumentKey } from "./legal-types";
import { siteConfig } from "./site";

// Oldest first. Terms and Privacy keep separate histories.
const archivedVersions: Record<LegalDocumentKey, LegalDocument[]> = {
  terms: [previousLegalDocuments.terms, october2026LegalDocuments.terms, october19LegalDocuments.terms, october21TermsDocument],
  privacy: [previousLegalDocuments.privacy, october2026LegalDocuments.privacy, october19LegalDocuments.privacy],
};

export function legalVersions(key: LegalDocumentKey) {
  return [...archivedVersions[key], legalDocuments[key]];
}

export function latestLegalArchive(key: LegalDocumentKey) {
  return archivedVersions[key][archivedVersions[key].length - 1];
}

export function currentLegalDocument(key: LegalDocumentKey) {
  return legalDocuments[key];
}

export function findLegalVersion(key: LegalDocumentKey, version: string) {
  return legalVersions(key).find((document) => document.version === version);
}

export function legalVersionMetadata(key: LegalDocumentKey, version: string): Metadata {
  const document = findLegalVersion(key, version);
  return {
    title: { absolute: document ? `${document.title} — גרסה ${version} | Viby` : "גרסה לא נמצאה | Viby" },
    description: document?.description,
    alternates: { canonical: `${siteConfig.url}/${key}/versions/${version}` },
    robots: { index: false, follow: false, noarchive: true, googleBot: { index: false, follow: false, noarchive: true } },
  };
}
