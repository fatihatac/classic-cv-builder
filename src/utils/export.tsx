import { ResumeData } from '../types';
import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, TabStopType, TabStopPosition, BorderStyle } from 'docx';
import { saveAs } from 'file-saver';
import { pdf } from '@react-pdf/renderer';
import { ResumePdf } from '../components/ResumePdf';
import React from 'react';

export const exportToTxt = (data: ResumeData) => {
  let content = `${data.personalInfo.fullName.toUpperCase()}\n`;
  content += `${data.personalInfo.location}\n`;
  
  const contacts = [];
  if (data.personalInfo.phone) contacts.push(data.personalInfo.phone);
  if (data.personalInfo.email) contacts.push(data.personalInfo.email);
  if (data.personalInfo.linkedin) contacts.push(data.personalInfo.linkedin);
  if (data.personalInfo.portfolio) contacts.push(data.personalInfo.portfolio);
  
  content += contacts.join(' | ') + '\n\n';

  data.sectionOrder.forEach(section => {
    switch (section) {
      case 'summary':
        if (data.summary.length > 0) {
          content += 'PROFILE SUMMARY\n' + '-'.repeat(20) + '\n';
          data.summary.forEach(item => content += `• ${item}\n`);
          content += '\n';
        }
        break;
      
      case 'coursework':
        if (data.coursework.length > 0) {
          content += 'RELEVANT COURSEWORK\n' + '-'.repeat(20) + '\n';
          content += data.coursework.join(' • ') + '\n\n';
        }
        break;

      case 'experience':
        if (data.experience.length > 0) {
          content += 'EXPERIENCE\n' + '-'.repeat(20) + '\n';
          data.experience.forEach(exp => {
            content += `${exp.company} - ${exp.role}\n`;
            content += `${exp.startDate} – ${exp.endDate}\n`;
            exp.description.forEach(desc => content += `  • ${desc}\n`);
            content += '\n';
          });
        }
        break;

      case 'projects':
        if (data.projects.length > 0) {
          content += 'PROJECTS\n' + '-'.repeat(20) + '\n';
          data.projects.forEach(proj => {
            content += `${proj.title}`;
            if (proj.technologies) content += ` | ${proj.technologies}`;
            content += '\n';
            content += `${proj.startDate} ${proj.endDate ? `– ${proj.endDate}` : ''}\n`;
            proj.description.forEach(desc => content += `  • ${desc}\n`);
            content += '\n';
          });
        }
        break;

      case 'skills':
        if (data.skills.length > 0) {
          content += 'TECHNICAL SKILLS\n' + '-'.repeat(20) + '\n';
          data.skills.forEach(skill => {
            content += `${skill.category}: ${skill.items}\n`;
          });
          content += '\n';
        }
        break;

      case 'education':
        if (data.education.length > 0) {
          content += 'EDUCATION\n' + '-'.repeat(20) + '\n';
          data.education.forEach(edu => {
            content += `${edu.institution}\n`;
            content += `${edu.startDate} – ${edu.endDate}\n`;
            content += `${edu.degree}\n`;
            content += `${edu.location}\n\n`;
          });
        }
        break;

      case 'certifications':
        if (data.certifications.length > 0) {
          content += 'EXTRACURRICULAR / CERTIFICATIONS\n' + '-'.repeat(20) + '\n';
          data.certifications.forEach(cert => content += `• ${cert}\n`);
          content += '\n';
        }
        break;
    }
  });

  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  saveAs(blob, `${data.personalInfo.fullName.replace(/\s+/g, '_')}_CV.txt`);
};

export const exportToDocx = async (data: ResumeData) => {
  // Helper to create a section header with bottom border
  const createSectionHeader = (text: string) => {
    return new Paragraph({
      text: text,
      heading: HeadingLevel.HEADING_2,
      border: {
        bottom: {
          color: "000000",
          space: 1,
          style: BorderStyle.SINGLE,
          size: 6,
        },
      },
      spacing: {
        before: 200,
        after: 100,
      },
    });
  };

  // Helper for bullet points
  const createBullet = (text: string) => {
    return new Paragraph({
      text: text,
      bullet: {
        level: 0,
      },
      spacing: {
        before: 50,
        after: 50,
      },
    });
  };

  // Helper for two-column row (left aligned text, right aligned text)
  const createTwoColumnRow = (leftText: string, rightText: string, boldLeft: boolean = false, italicLeft: boolean = false) => {
    return new Paragraph({
      children: [
        new TextRun({
          text: leftText,
          bold: boldLeft,
          italics: italicLeft,
        }),
        new TextRun({
          text: `\t${rightText}`,
          bold: false,
        }),
      ],
      tabStops: [
        {
          type: TabStopType.RIGHT,
          position: TabStopPosition.MAX,
        },
      ],
      spacing: {
        before: 50,
        after: 50,
      },
    });
  };

  const sections = [];

  // Header
  const contactInfo = [];
  if (data.personalInfo.phone) contactInfo.push(data.personalInfo.phone);
  if (data.personalInfo.email) contactInfo.push(data.personalInfo.email);
  if (data.personalInfo.linkedin) contactInfo.push(data.personalInfo.linkedin.replace(/^https?:\/\//, ''));
  if (data.personalInfo.portfolio) contactInfo.push("Portfolio");

  sections.push(
    new Paragraph({
      text: data.personalInfo.fullName,
      heading: HeadingLevel.HEADING_1,
      alignment: AlignmentType.CENTER,
      spacing: { after: 50 },
    }),
    new Paragraph({
      text: data.personalInfo.location,
      alignment: AlignmentType.CENTER,
      spacing: { after: 50 },
    }),
    new Paragraph({
      text: contactInfo.join(" | "),
      alignment: AlignmentType.CENTER,
      spacing: { after: 200 },
    })
  );

  // Dynamic Sections
  data.sectionOrder.forEach(sectionKey => {
    switch (sectionKey) {
      case 'summary':
        if (data.summary.length > 0) {
          sections.push(createSectionHeader("Profile Summary"));
          data.summary.forEach(item => sections.push(createBullet(item)));
        }
        break;

      case 'coursework':
        if (data.coursework.length > 0) {
          sections.push(createSectionHeader("Relevant Coursework"));
          
          const items = data.coursework;
          const chunkSize = 4;
          for (let i = 0; i < items.length; i += chunkSize) {
            const chunk = items.slice(i, i + chunkSize);
            sections.push(new Paragraph({
              children: chunk.map((item, idx) => new TextRun({
                text: `• ${item}${idx < chunk.length - 1 ? '\t' : ''}`,
              })),
              tabStops: [
                { type: TabStopType.LEFT, position: 2500 },
                { type: TabStopType.LEFT, position: 5000 },
                { type: TabStopType.LEFT, position: 7500 },
              ],
              spacing: { before: 50, after: 50 }
            }));
          }
        }
        break;

      case 'experience':
        if (data.experience.length > 0) {
          sections.push(createSectionHeader("Experience"));
          data.experience.forEach(exp => {
            sections.push(
              new Paragraph({
                children: [
                  new TextRun({ text: exp.company, bold: true }),
                  new TextRun({ text: " - " }),
                  new TextRun({ text: exp.role, italics: true }),
                  new TextRun({ text: `\t${exp.startDate} – ${exp.endDate}` }),
                ],
                tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }],
                spacing: { before: 100, after: 50 }
              })
            );
            exp.description.forEach(desc => sections.push(createBullet(desc)));
          });
        }
        break;

      case 'projects':
        if (data.projects.length > 0) {
          sections.push(createSectionHeader("Projects"));
          data.projects.forEach(proj => {
            let titleText = proj.title;
            if (proj.technologies) titleText += ` | ${proj.technologies}`;
            
            sections.push(
              new Paragraph({
                children: [
                  new TextRun({ text: proj.title, bold: true }),
                  new TextRun({ text: proj.technologies ? ` | ${proj.technologies}` : "", italics: true }),
                  new TextRun({ text: `\t${proj.startDate}${proj.endDate ? ` – ${proj.endDate}` : ''}` }),
                ],
                tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }],
                spacing: { before: 100, after: 50 }
              })
            );
            proj.description.forEach(desc => sections.push(createBullet(desc)));
          });
        }
        break;

      case 'skills':
        if (data.skills.length > 0) {
          sections.push(createSectionHeader("Technical Skills"));
          data.skills.forEach(skill => {
            sections.push(new Paragraph({
              children: [
                new TextRun({ text: `${skill.category}: `, bold: true }),
                new TextRun({ text: skill.items }),
              ],
              spacing: { before: 50, after: 50 }
            }));
          });
        }
        break;

      case 'education':
        if (data.education.length > 0) {
          sections.push(createSectionHeader("Education"));
          data.education.forEach(edu => {
            sections.push(createTwoColumnRow(edu.institution, `${edu.startDate} – ${edu.endDate}`, true));
            sections.push(createTwoColumnRow(edu.degree, edu.location, false, true));
            sections.push(new Paragraph({ text: "", spacing: { after: 100 } })); // Spacer
          });
        }
        break;

      case 'certifications':
        if (data.certifications.length > 0) {
          sections.push(createSectionHeader("Extracurricular / Certifications"));
          data.certifications.forEach(cert => sections.push(createBullet(cert)));
        }
        break;
    }
  });

  const doc = new Document({
    sections: [{
      properties: {
        page: {
          margin: {
            top: 720, // 0.5 inch
            right: 720,
            bottom: 720,
            left: 720,
          },
        },
      },
      children: sections,
    }],
    styles: {
      default: {
        document: {
          run: {
            font: "Times New Roman",
            size: 21, // 10.5pt
          },
          paragraph: {
            spacing: {
              line: 240, // Single spacing
            },
          },
        },
        heading1: {
          run: {
            font: "Times New Roman",
            size: 44, // 22pt
            bold: true,
            allCaps: true,
          },
        },
        heading2: {
          run: {
            font: "Times New Roman",
            size: 28, // 14pt
            bold: true,
          },
        },
      },
    },
  });

  const buffer = await Packer.toBlob(doc);
  saveAs(buffer, `${data.personalInfo.fullName.replace(/\s+/g, '_')}_CV.docx`);
};

export const exportToPdf = async (data: ResumeData) => {
  const blob = await pdf(<ResumePdf data={data} />).toBlob();
  saveAs(blob, `${data.personalInfo.fullName.replace(/\s+/g, '_')}_CV.pdf`);
};

export const exportToJson = (data: ResumeData) => {
  const jsonString = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonString], { type: 'application/json;charset=utf-8' });
  saveAs(blob, `${data.personalInfo.fullName.replace(/\s+/g, '_')}_CV.json`);
};
