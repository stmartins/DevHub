import type { Localized } from "../i18n/language";

// Généré depuis resumme-builder-fork/data/build_cv.py — même contenu que les
// PDF de public/cv/. Mettre à jour les deux ensemble.

export type CvVersion = "short" | "long";

export type Experience = {
  company: string;
  location: string;
  startDate: string;
  endDate: string | null;
  position: Localized;
  summary: Localized;
  highlights: Record<CvVersion, { fr: string[]; en: string[] }>;
};

export const experiences: Experience[] = [
  {
    "company": "Figaro Classifieds",
    "location": "Paris",
    "startDate": "2023-05",
    "endDate": null,
    "position": {
      "fr": "Développeur Full Stack",
      "en": "Full Stack Developer"
    },
    "summary": {
      "fr": "Développement et évolution de Cadremploi.fr au sein d’une équipe produit, sur une plateforme à fort trafic (1,5 M de visites mensuelles) et à fortes contraintes réglementaires (RGPD).",
      "en": "Building and evolving Cadremploi.fr, a French executive job board, within a product team: high-traffic platform (1.5M monthly visits) under strict regulatory constraints (GDPR)."
    },
    "highlights": {
      "short": {
        "fr": [
          "Refonte complète de Cadremploi.fr en Vue 3 / Nuxt 3 : 1ᵉʳ contributeur du projet, nouvelle navigation mobile, parcours de dépôt de CV optimisé par A/B testing.",
          "SEO technique sur toute la plateforme : données structurées, pages par localité, migration de la taxonomie à 100 % avec plan de redirections 301.",
          "API de conformité RGPD en Go : suppression et export des données sur 13 systèmes, batch de réconciliation ayant purgé 917 comptes orphelins.",
          "API de recherche Go en architecture hexagonale (ElasticSearch) et fusion de 2 microservices en une API unique.",
          "94 versions en production du monolithe Kotlin / Oracle. 640+ PR fusionnées, ~300 relues. GCP, Kubernetes, Terraform."
        ],
        "en": [
          "Full rebuild of Cadremploi.fr in Vue 3 / Nuxt 3: #1 contributor to the project, new mobile navigation, CV upload flow optimized through A/B testing.",
          "Technical SEO across the whole platform: structured data, location pages, 100% taxonomy migration with a 301 redirect plan.",
          "GDPR compliance API in Go: data deletion and export across 13 systems, a reconciliation batch that purged 917 orphaned accounts.",
          "Go search API in hexagonal architecture (ElasticSearch) and merged 2 microservices into a single API.",
          "94 production releases of the Kotlin / Oracle monolith. 640+ merged PRs, ~300 reviewed. GCP, Kubernetes, Terraform."
        ]
      },
      "long": {
        "fr": [
          "Refonte complète de Cadremploi.fr en Vue 3 / Nuxt 3, rejointe dès son lancement : 1ᵉʳ contributeur du projet, en charge de briques clés (fiche offre, authentification, inscription, page d’accueil) et des tests end-to-end.",
          "Expérience mobile et conversion : nouvelle navigation mobile déployée sur l’ensemble du site via une librairie de composants partagée, page de dépôt de CV optimisée par A/B testing.",
          "SEO technique sur toute la plateforme (Nuxt, Go, Kotlin) : données structurées, pages par localité, sitemap automatisé. Migration de la taxonomie du site à 100 % avec plan de redirections 301.",
          "API de recherche Go en architecture hexagonale (ElasticSearch), dont je suis le 1ᵉʳ contributeur sur le domaine métier : 9 stratégies de recherche, recherche et autocomplétion par localité.",
          "API de conformité RGPD en Go, 1ᵉʳ contributeur : suppression et export des données sur 13 systèmes, rétention légale de 6 ans. Conception d’un batch de réconciliation qui a purgé 917 comptes orphelins dès sa mise en production.",
          "Fusion de 2 microservices en une API unique (Go) pour l’espace recruteurs Figaro Emploi : décommissionnement des anciens backends, infrastructure en Terraform.",
          "Monolithe Kotlin (Spring, Oracle) maintenu en parallèle de la refonte : 94 versions en production, résolution d’un incident de production sur la base Oracle, mise en conformité CNIL de l’authentification.",
          "Déploiement sur GCP (Kubernetes, Helm, Terraform), supervision Datadog. 640+ PR fusionnées sur 31 dépôts, ~300 PR relues, participation aux choix d’architecture."
        ],
        "en": [
          "Full rebuild of Cadremploi.fr in Vue 3 / Nuxt 3, joined at kickoff: #1 contributor to the project, in charge of key areas (job ad page, authentication, sign-up, homepage) and end-to-end tests.",
          "Mobile experience and conversion: new mobile navigation rolled out site-wide through a shared component library, CV upload page optimized through A/B testing.",
          "Technical SEO across the whole platform (Nuxt, Go, Kotlin): structured data, location pages, automated sitemap. Migrated the site taxonomy to 100% with a 301 redirect plan.",
          "Go search API in hexagonal architecture (ElasticSearch), top contributor to its business domain: 9 search strategies, location search and autocomplete.",
          "GDPR compliance API in Go, top contributor: data deletion and export across 13 systems, 6-year legal retention. Designed a reconciliation batch that purged 917 orphaned accounts on its first production run.",
          "Merged 2 microservices into a single API (Go) for the Figaro Emploi recruiter space: decommissioned the old backends, infrastructure in Terraform.",
          "Kotlin monolith (Spring, Oracle) maintained alongside the rebuild: 94 production releases, resolved an Oracle production incident, brought authentication into CNIL compliance.",
          "Deployments on GCP (Kubernetes, Helm, Terraform), Datadog monitoring. 640+ merged PRs across 31 repositories, ~300 PRs reviewed, active part in architecture decisions."
        ]
      }
    }
  },
  {
    "company": "T2 Technology",
    "location": "Torcy",
    "startDate": "2020-01",
    "endDate": "2023-05",
    "position": {
      "fr": "Développeur Full Stack",
      "en": "Full Stack Developer"
    },
    "summary": {
      "fr": "Développement de solutions logicielles dans le domaine de l’imagerie médicale (PACS, impression d’examens, services en ligne) au sein d’une petite équipe agile.",
      "en": "Software development for medical imaging (PACS, exam printing, online services) in a small agile team."
    },
    "highlights": {
      "short": {
        "fr": [
          "Service Kotlin de transfert d’examens DICOM (interopérabilité DICOM / HL7, équipements multi-constructeurs) et API Go de mise à disposition sécurisée des examens.",
          "Solutions d’impression médicale en C++ et C# : performance et gestion mémoire sur des images volumineuses."
        ],
        "en": [
          "Kotlin DICOM exam transfer service (DICOM / HL7 interoperability, multi-vendor equipment) and a Go API for secure online exam access.",
          "Medical printing software in C++ and C#: performance and memory management on large images."
        ]
      },
      "long": {
        "fr": [
          "Co-conception d’un service Kotlin de transfert d’examens via le protocole DICOM : conformité aux standards DICOM et HL7 et tests d’interopérabilité entre équipements de constructeurs différents.",
          "Co-conception d’une API Go de mise à disposition sécurisée des examens en ligne (authentification, gestion des rôles), avec les interfaces web de consultation.",
          "Maintenance de solutions d’impression médicale en C++ et C# : performance et gestion mémoire sur des images volumineuses."
        ],
        "en": [
          "Co-designed a Kotlin exam transfer service over the DICOM protocol: compliance with DICOM and HL7 standards and interoperability testing across equipment from different vendors.",
          "Co-designed a Go API for secure online access to medical exams (authentication, role management), along with the web viewing interfaces.",
          "Maintained medical printing software in C++ and C#: performance and memory management on large images."
        ]
      }
    }
  }
];

export const education = {
  school: "42 Paris",
  degree: {
    fr: "Architecte en Technologie Numérique (niveau Master)",
    en: "Digital Technology Architect (Master's level)",
  } satisfies Localized,
  startDate: "2015-11",
  endDate: "2020-03",
};

export function cvPdfUrl(version: CvVersion, language: "fr" | "en"): string {
  return `/cv/stephane-martins-cv-${version}-${language}.pdf`;
}
