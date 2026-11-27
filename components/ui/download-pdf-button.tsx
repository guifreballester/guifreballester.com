"use client";

import type { WorkExperience, Education, Skill } from "@/types";

interface DownloadPDFButtonProps {
  workExperience: WorkExperience[];
  education: Education[];
  skills: Skill[];
  languages: string[];
}

export function DownloadPDFButton({
  workExperience,
  education,
  skills,
  languages,
}: DownloadPDFButtonProps) {
  const generatePDF = async () => {
    // Lazy-load jsPDF so its ~100 KB only ships when someone clicks Download.
    const { jsPDF } = await import("jspdf");
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 20;
    const contentWidth = pageWidth - margin * 2;
    let y = 20;

    const checkPageBreak = (neededSpace: number) => {
      if (y + neededSpace > 280) {
        doc.addPage();
        y = 20;
      }
    };

    // Header
    doc.setFontSize(24);
    doc.setFont("helvetica", "bold");
    doc.text("Guifré Ballester", margin, y);
    y += 8;

    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(100);
    doc.text("Product Lead | AI & Data Products", margin, y);
    y += 6;
    doc.setFontSize(10);
    doc.text("Barcelona, Spain  |  ", margin, y);
    const locationWidth = doc.getTextWidth("Barcelona, Spain  |  ");
    doc.setTextColor(0, 102, 204);
    doc.textWithLink("guifreballester.com", margin + locationWidth, y, {
      url: "https://guifreballester.com",
    });
    doc.setTextColor(100);
    y += 12;

    // Introduction
    doc.setTextColor(0);
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    const intro =
      "Product Lead at Hilbert, leading the product team across AI and data products. Helped grow SE Ranking's Data API from $0 to $50K MRR in nine months and contributed to approximately $200K in new incremental MRR at Twilio. Experience in product strategy, team development, pricing, go-to-market, and enterprise customer discovery, supported by an engineering and data science background.";
    const introLines = doc.splitTextToSize(intro, contentWidth);
    doc.text(introLines, margin, y);
    y += introLines.length * 5 + 10;

    // Divider
    doc.setDrawColor(200);
    doc.line(margin, y, pageWidth - margin, y);
    y += 10;

    // Work Experience
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(0);
    doc.text("Work Experience", margin, y);
    y += 8;

    workExperience.forEach((exp) => {
      // Keep an experience together when the complete entry fits on a page.
      const grouped = "positions" in exp;
      const positions = grouped ? exp.positions : [exp];
      doc.setFontSize(9);
      doc.setFont("helvetica", "normal");
      const entryHeight = positions.reduce((height, position) => {
        const descriptionHeight = position.description
          ? doc.splitTextToSize(position.description, contentWidth).length * 4 + 2
          : 0;
        const highlightsHeight = (position.highlights ?? []).reduce(
          (total, highlight) => total + doc.splitTextToSize(highlight, contentWidth - 5).length * 4 + 2,
          0
        );
        return height + 17 + descriptionHeight + highlightsHeight;
      }, grouped ? 8 : 0);
      checkPageBreak(entryHeight <= 260 ? entryHeight : 35);

      if (grouped) {
        doc.setFontSize(11);
        doc.setFont("helvetica", "bold");
        doc.setTextColor(0);
        doc.text(exp.company, margin, y);
        doc.setFontSize(10);
        doc.setFont("helvetica", "normal");
        doc.setTextColor(100);
        doc.text(exp.duration, pageWidth - margin, y, { align: "right" });
        y += 8;
      }

      positions.forEach((position) => {
        doc.setFontSize(11);
        doc.setFont("helvetica", "bold");
        doc.setTextColor(0);
        doc.text(position.role, margin, y);

        doc.setFontSize(10);
        doc.setFont("helvetica", "normal");
        doc.setTextColor(100);
        const durationWidth = doc.getTextWidth(position.duration);
        doc.text(position.duration, pageWidth - margin - durationWidth, y);
        y += 5;

        if (!grouped) {
          doc.setFontSize(10);
          doc.setTextColor(80);
          const companyUrl = position.projects?.[0]?.href;
          if (companyUrl) {
            doc.setTextColor(0, 102, 204);
            doc.textWithLink(exp.company, margin, y, {
              url: `https://guifreballester.com${companyUrl}`,
            });
          } else {
            doc.text(exp.company, margin, y);
          }
          y += 6;
        }

        doc.setFontSize(9);
        doc.setFont("helvetica", "normal");
        doc.setTextColor(40);
        if (position.description) {
          const lines = doc.splitTextToSize(position.description, contentWidth);
          checkPageBreak(lines.length * 4 + 3);
          doc.text(lines, margin, y);
          y += lines.length * 4 + 2;
        }

        position.highlights?.forEach((highlight) => {
          const lines = doc.splitTextToSize(highlight, contentWidth - 5);
          checkPageBreak(lines.length * 4 + 3);
          doc.text("•", margin, y);
          doc.text(lines, margin + 5, y);
          y += lines.length * 4 + 2;
        });

        y += 4;
      });
    });

    y += 6;

    // Education
    checkPageBreak(40);
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(0);
    doc.text("Education", margin, y);
    y += 8;

    education.forEach((edu) => {
      checkPageBreak(15);

      doc.setFontSize(11);
      doc.setFont("helvetica", "bold");
      doc.setTextColor(0);
      doc.text(edu.degree, margin, y);

      doc.setFontSize(10);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(100);
      const durationWidth = doc.getTextWidth(edu.duration);
      doc.text(edu.duration, pageWidth - margin - durationWidth, y);
      y += 5;

      doc.setFontSize(10);
      doc.setTextColor(80);
      doc.text(edu.institution, margin, y);
      y += 8;
    });

    y += 6;

    // Skills
    checkPageBreak(50);
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(0);
    doc.text("Skills", margin, y);
    y += 8;

    skills.forEach((skillGroup) => {
      checkPageBreak(15);

      doc.setFontSize(10);
      doc.setFont("helvetica", "bold");
      doc.setTextColor(60);
      doc.text(skillGroup.category, margin, y);
      y += 5;

      doc.setFontSize(9);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(0);
      const skillsText = skillGroup.items.join("  |  ");
      const skillLines = doc.splitTextToSize(skillsText, contentWidth);
      doc.text(skillLines, margin, y);
      y += skillLines.length * 4 + 4;
    });

    y += 4;

    // Languages
    checkPageBreak(25);
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(0);
    doc.text("Languages", margin, y);
    y += 8;

    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(0);
    doc.text(languages.join("  |  "), margin, y);
    y += 10;

    // Interests
    checkPageBreak(25);
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(0);
    doc.text("Interests", margin, y);
    y += 8;

    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(0);
    doc.text(
      "AI/ML applications, DevOps tooling, Endurance sports (Ironman finisher, sub-11hr)",
      margin,
      y
    );

    // Save
    doc.save("guifre-ballester-resume.pdf");
  };

  return (
    <button
      onClick={generatePDF}
      className="button-primary"
    >
      <svg
        className="h-4 w-4"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
        />
      </svg>
      Download PDF
    </button>
  );
}
