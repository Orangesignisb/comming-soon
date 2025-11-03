import ProjectsPage from '@/components/ProjectsPage'
import { getAllProjects } from '../actions';
import { Metadata } from 'next';
import Script from 'next/script';
import WhatsAppFloat from '@/components/WhatsappFloat';

export const metadata: Metadata = {
  title: "Our Projects | Orange Sign - Printing & Signage Studio Islamabad",
  description:
    "Explore our completed printing and signage projects across Islamabad and Pakistan. See how Orange Sign delivers premium-quality 3D sign boards, custom printing, branding, and display solutions.",
  keywords: [
    "Orange Sign projects",
    "printing projects Islamabad",
    "signage portfolio",
    "3D sign board Islamabad",
    "branding projects Pakistan",
    "custom printing work",
    "Orange Sign Islamabad portfolio",
  ],
  openGraph: {
    title: "Our Projects | Orange Sign - Premium Printing & Signage Studio",
    description:
      "Explore Orange Sign’s portfolio of completed printing and signage projects in Islamabad — 3D signboards, display solutions, and custom branding work.",
    url: "https://orangesignisb.com/projects",
    siteName: "Orange Sign",
    images: [
      {
        url: "https://orangesignisb.com/og-image.jpg", // upload a 1200x630 OG image showcasing project highlights
        width: 1200,
        height: 630,
        alt: "Orange Sign Projects - Premium Printing and Signage in Islamabad",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Projects | Orange Sign - Printing & Signage Studio Islamabad",
    description:
      "See how Orange Sign brings creativity and quality to printing and signage projects across Pakistan.",
    images: ["https://orangesignisb.com/og-projects.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://orangesignisb.com/projects",
  },
};



const ProjectsDetailsPage = async () => {
  const projects = await getAllProjects();

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Orange Sign Projects",
    description:
      "Portfolio of printing and signage projects by Orange Sign in Islamabad, Pakistan.",
    itemListElement: projects?.data.map((project, index) => ({
      "@type": "CreativeWork",
      position: index + 1,
      name: project.name,
      description: project.description,
      image: project.image,
      url: `https://orangesignisb.com/projects/${project.id}`,
    })),
  };

  return <>
    <>
      <WhatsAppFloat />
      <Script
        id="orange-sign-projects-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <ProjectsPage initialProjects={projects.data || []} />
    </></>;
}

export default ProjectsDetailsPage
