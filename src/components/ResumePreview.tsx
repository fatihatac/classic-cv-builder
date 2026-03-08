import React from 'react';
import { ResumeData } from '../types';
import { Phone, Mail, Linkedin, Globe, Github, Twitter } from 'lucide-react';
import { InlineEdit } from './InlineEdit';

interface ResumePreviewProps {
  data: ResumeData;
  targetRef?: React.RefObject<HTMLDivElement | null>;
  onChange?: (data: ResumeData) => void;
}

export const ResumePreview: React.FC<ResumePreviewProps> = ({ data, targetRef, onChange }) => {
  const handleUpdate = (path: string, value: any) => {
    if (!onChange) return;
    
    const newData = JSON.parse(JSON.stringify(data));
    const parts = path.split('.');
    let current = newData;
    
    for (let i = 0; i < parts.length - 1; i++) {
      const part = parts[i];
      // Handle array indices like "experience[0]"
      if (part.includes('[') && part.includes(']')) {
        const [name, indexStr] = part.split('[');
        const index = parseInt(indexStr.replace(']', ''));
        current = current[name][index];
      } else {
        current = current[part];
      }
    }
    
    const lastPart = parts[parts.length - 1];
    if (lastPart.includes('[') && lastPart.includes(']')) {
      const [name, indexStr] = lastPart.split('[');
      const index = parseInt(indexStr.replace(']', ''));
      current[name][index] = value;
    } else {
      current[lastPart] = value;
    }
    
    onChange(newData);
  };

  const getFontFamily = (font: string) => {
    switch (font) {
      case 'sans': return '"Inter", ui-sans-serif, system-ui, sans-serif';
      case 'serif': return '"Times New Roman", Times, serif';
      case 'mono': return '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace';
      case 'georgia': return 'Georgia, serif';
      case 'arial': return 'Arial, Helvetica, sans-serif';
      case 'calibri': return '"Gill Sans", "Gill Sans MT", Calibri, "Trebuchet MS", sans-serif';
      case 'merriweather': return '"Merriweather", serif';
      case 'playfair': return '"Playfair Display", serif';
      case 'lora': return '"Lora", serif';
      case 'bitter': return '"Bitter", serif';
      case 'roboto': return '"Roboto", sans-serif';
      case 'opensans': return '"Open Sans", sans-serif';
      case 'lato': return '"Lato", sans-serif';
      case 'montserrat': return '"Montserrat", sans-serif';
      case 'oswald': return '"Oswald", sans-serif';
      case 'raleway': return '"Raleway", sans-serif';
      case 'poppins': return '"Poppins", sans-serif';
      case 'nunito': return '"Nunito", sans-serif';
      case 'sourcesans': return '"Source Sans Pro", sans-serif';
      case 'firacode': return '"Fira Code", monospace';
      case 'inconsolata': return '"Inconsolata", monospace';
      default: return '"Times New Roman", Times, serif';
    }
  };

  const getIcon = (iconName: string, size: number) => {
    const props = { size, className: "pdf-icon" };
    switch (iconName) {
      case 'github': return <Github {...props} />;
      case 'linkedin': return <Linkedin {...props} />;
      case 'twitter': return <Twitter {...props} />;
      case 'phone': return <Phone {...props} />;
      case 'mail': return <Mail {...props} />;
      case 'globe':
      default: return <Globe {...props} />;
    }
  };

  return (
    <div className="w-full flex justify-center bg-gray-100 p-8 print:p-0 print:bg-white">
      <div 
        ref={targetRef}
        className="bg-white w-[210mm] min-h-[297mm] p-[15mm] shadow-xl print:shadow-none print:w-full print:h-auto text-black leading-normal relative"
        style={{ 
          fontFamily: getFontFamily(data.font),
          WebkitPrintColorAdjust: data.enableBackgroundGraphics ? 'exact' : 'auto',
          printColorAdjust: data.enableBackgroundGraphics ? 'exact' : 'auto'
        }}
      >
        {/* Page Break Indicator */}
        <div 
          className="absolute left-0 w-full border-b-2 border-dashed border-red-300 print:hidden pointer-events-none flex items-center justify-end pr-2"
          style={{ top: '297mm' }}
        >
          <span className="text-xs text-red-400 bg-white px-1 font-medium">Page Break (A4)</span>
        </div>

        {/* Header */}
        <header 
          className={`text-${data.personalInfo.headerAlign || 'center'}`} 
          style={{ marginBottom: `${data.spacing?.headerBottom ?? 5}mm` }}
        >
          <h1 className="font-bold tracking-wide" style={{ fontSize: `${data.fontSizes.name}pt`, marginBottom: `${data.spacing?.nameBottom ?? 2}mm` }}>
            {onChange ? (
              <InlineEdit 
                value={data.personalInfo.fullName.toLocaleUpperCase('tr-TR')} 
                onChange={(val) => handleUpdate('personalInfo.fullName', val)}
                tagName="span"
              />
            ) : (
              data.personalInfo.fullName.toLocaleUpperCase('tr-TR')
            )}
          </h1>
          <div className="mb-2" style={{ fontSize: `${data.fontSizes.body}pt` }}>
            {onChange ? (
              <InlineEdit 
                value={data.personalInfo.location} 
                onChange={(val) => handleUpdate('personalInfo.location', val)}
              />
            ) : (
              data.personalInfo.location
            )}
          </div>
          
          <div 
            className={`flex items-center flex-wrap ${
              (data.personalInfo.headerAlign || 'center') === 'center' ? 'justify-center' : 
              (data.personalInfo.headerAlign === 'right' ? 'justify-end' : 'justify-start')
            }`} 
            style={{ fontSize: `${data.fontSizes.body}pt`, gap: `${data.spacing?.contactGap ?? 4}mm` }}
          >
            {data.personalInfo.phone && (
              <div className="flex items-center gap-1">
                <Phone size={data.fontSizes.body} className="pdf-icon" />
                {onChange ? (
                  <InlineEdit 
                    value={data.personalInfo.phone} 
                    onChange={(val) => handleUpdate('personalInfo.phone', val)}
                  />
                ) : (
                  <span>{data.personalInfo.phone}</span>
                )}
              </div>
            )}
            {data.personalInfo.email && (
              <div className="flex items-center gap-1">
                <Mail size={data.fontSizes.body} className="pdf-icon" />
                {onChange ? (
                  <InlineEdit 
                    value={data.personalInfo.email} 
                    onChange={(val) => handleUpdate('personalInfo.email', val)}
                  />
                ) : (
                  <a href={`mailto:${data.personalInfo.email}`} className="hover:underline">{data.personalInfo.email}</a>
                )}
              </div>
            )}
            {data.personalInfo.linkedin && (
              <div className="flex items-center gap-1">
                <Linkedin size={data.fontSizes.body} className="pdf-icon" />
                {onChange ? (
                  <InlineEdit 
                    value={data.personalInfo.linkedin} 
                    onChange={(val) => handleUpdate('personalInfo.linkedin', val)}
                  />
                ) : (
                  <a href={`https://${data.personalInfo.linkedin}`} target="_blank" rel="noreferrer" className="hover:underline">{data.personalInfo.linkedin.replace(/^https?:\/\//, '')}</a>
                )}
              </div>
            )}
            {data.personalInfo.portfolio && (
              <div className="flex items-center gap-1">
                <Globe size={data.fontSizes.body} className="pdf-icon" />
                {onChange ? (
                  <InlineEdit 
                    value={data.personalInfo.portfolio} 
                    onChange={(val) => handleUpdate('personalInfo.portfolio', val)}
                  />
                ) : (
                  <a href={data.personalInfo.portfolio.startsWith('http') ? data.personalInfo.portfolio : `https://${data.personalInfo.portfolio}`} target="_blank" rel="noreferrer" className="hover:underline">Portfolio</a>
                )}
              </div>
            )}
            {data.personalInfo.customFields?.map((field, index) => (
              <div key={index} className="flex items-center gap-1">
                {getIcon(field.icon, data.fontSizes.body)}
                {onChange ? (
                  <InlineEdit 
                    value={field.value} 
                    onChange={(val) => handleUpdate(`personalInfo.customFields[${index}].value`, val)}
                  />
                ) : (
                  field.link ? (
                    <a href={field.link.startsWith('http') ? field.link : `https://${field.link}`} target="_blank" rel="noreferrer" className="hover:underline">{field.value}</a>
                  ) : (
                    <span>{field.value}</span>
                  )
                )}
              </div>
            ))}
          </div>
        </header>

        {/* Dynamic Sections */}
        {data.sectionOrder.map((section) => {
          const title = data.sectionTitles?.[section] || section;
          const showBullets = data.sectionSettings?.[section]?.showBulletPoints ?? true;
          const isVisible = data.sectionSettings?.[section]?.isVisible ?? true;

          if (!isVisible) return null;

          // Check if it's a custom section
          const customSection = data.customSections?.find(s => s.id === section);
          if (customSection) {
            return (
              <section key={section} style={{ marginBottom: `${data.spacing?.section ?? 10}mm` }}>
                <div style={{ marginBottom: `${data.spacing?.titleBottom ?? 2}mm`, borderBottom: '1px solid black', paddingBottom: '2px' }}>
                  <h2 className="font-bold" style={{ fontSize: `${data.fontSizes.headings}pt` }}>
                    {onChange ? (
                      <InlineEdit 
                        value={title} 
                        onChange={(val) => handleUpdate(`sectionTitles.${section}`, val)}
                      />
                    ) : (
                      title
                    )}
                  </h2>
                </div>
                <ul className={`${showBullets ? 'list-disc ml-5' : ''}`} style={{ fontSize: `${data.fontSizes.body}pt` }}>
                  {customSection.items.map((item, index) => (
                    <li key={index} className={`${showBullets ? 'pl-1' : ''}`} style={{ marginBottom: `${data.spacing?.bullet ?? 1}mm` }}>
                      {onChange ? (
                        <InlineEdit 
                          value={item} 
                          onChange={(val) => {
                            // Find index of custom section in array
                            const sectionIndex = data.customSections!.findIndex(s => s.id === section);
                            handleUpdate(`customSections[${sectionIndex}].items[${index}]`, val);
                          }}
                          multiline
                        />
                      ) : (
                        item
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            );
          }

          switch (section) {
            case 'summary':
              return data.summary.length > 0 && (
                <section key="summary" style={{ marginBottom: `${data.spacing?.section ?? 10}mm` }}>
                  <div style={{ marginBottom: `${data.spacing?.titleBottom ?? 2}mm`, borderBottom: '1px solid black', paddingBottom: '2px' }}>
                    <h2 className="font-bold" style={{ fontSize: `${data.fontSizes.headings}pt` }}>
                      {onChange ? (
                        <InlineEdit 
                          value={title} 
                          onChange={(val) => handleUpdate(`sectionTitles.${section}`, val)}
                        />
                      ) : (
                        title
                      )}
                    </h2>
                  </div>
                  <ul className={`${showBullets ? 'list-disc ml-5' : ''}`} style={{ fontSize: `${data.fontSizes.body}pt` }}>
                    {data.summary.map((item, index) => (
                      <li key={index} className={`${showBullets ? 'pl-1' : ''}`} style={{ marginBottom: `${data.spacing?.bullet ?? 1}mm` }}>
                        {onChange ? (
                          <InlineEdit 
                            value={item} 
                            onChange={(val) => handleUpdate(`summary[${index}]`, val)}
                            multiline
                          />
                        ) : (
                          item
                        )}
                      </li>
                    ))}
                  </ul>
                </section>
              );
            case 'coursework':
              return data.coursework.length > 0 && (
                <section key="coursework" style={{ marginBottom: `${data.spacing?.section ?? 10}mm` }}>
                  <div style={{ marginBottom: `${data.spacing?.titleBottom ?? 2}mm`, borderBottom: '1px solid black', paddingBottom: '2px' }}>
                    <h2 className="font-bold" style={{ fontSize: `${data.fontSizes.headings}pt` }}>
                      {onChange ? (
                        <InlineEdit 
                          value={title} 
                          onChange={(val) => handleUpdate(`sectionTitles.${section}`, val)}
                        />
                      ) : (
                        title
                      )}
                    </h2>
                  </div>
                  <div className="grid grid-cols-4 gap-x-2 gap-y-1" style={{ fontSize: `${data.fontSizes.body}pt` }}>
                    {data.coursework.map((item, index) => (
                      <div key={index} className="flex items-start py-0.5" style={{ marginBottom: `${data.spacing?.bullet ?? 1}mm` }}>
                        {showBullets && <span className="mr-1.5 mt-0.5">•</span>}
                        <span>
                          {onChange ? (
                            <InlineEdit 
                              value={item} 
                              onChange={(val) => handleUpdate(`coursework[${index}]`, val)}
                            />
                          ) : (
                            item
                          )}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
              );
            case 'experience':
              return data.experience.length > 0 && (
                <section key="experience" style={{ marginBottom: `${data.spacing?.section ?? 10}mm` }}>
                  <div style={{ marginBottom: `${data.spacing?.titleBottom ?? 2}mm`, borderBottom: '1px solid black', paddingBottom: '2px' }}>
                    <h2 className="font-bold" style={{ fontSize: `${data.fontSizes.headings}pt` }}>
                      {onChange ? (
                        <InlineEdit 
                          value={title} 
                          onChange={(val) => handleUpdate(`sectionTitles.${section}`, val)}
                        />
                      ) : (
                        title
                      )}
                    </h2>
                  </div>
                  <div>
                    {data.experience.map((exp, index) => (
                      <div key={exp.id} className="break-inside-avoid" style={{ marginBottom: `${(data.spacing?.item ?? 2)}mm` }}>
                        <div className="flex justify-between items-baseline mb-1">
                          <div style={{ fontSize: `${data.fontSizes.subheadings}pt` }}>
                            <span className="font-bold">
                              {onChange ? (
                                <InlineEdit 
                                  value={exp.company} 
                                  onChange={(val) => handleUpdate(`experience[${index}].company`, val)}
                                />
                              ) : (
                                exp.company
                              )}
                            </span> - <span className="italic font-medium">
                              {onChange ? (
                                <InlineEdit 
                                  value={exp.role} 
                                  onChange={(val) => handleUpdate(`experience[${index}].role`, val)}
                                />
                              ) : (
                                exp.role
                              )}
                            </span>
                          </div>
                          <div className="font-medium whitespace-nowrap" style={{ fontSize: `${data.fontSizes.body}pt` }}>
                            {onChange ? (
                              <>
                                <InlineEdit 
                                  value={exp.startDate} 
                                  onChange={(val) => handleUpdate(`experience[${index}].startDate`, val)}
                                /> – <InlineEdit 
                                  value={exp.endDate} 
                                  onChange={(val) => handleUpdate(`experience[${index}].endDate`, val)}
                                />
                              </>
                            ) : (
                              `${exp.startDate} – ${exp.endDate}`
                            )}
                          </div>
                        </div>
                        <ul className={`${showBullets ? 'list-disc ml-5' : ''}`} style={{ fontSize: `${data.fontSizes.body}pt` }}>
                          {exp.description.map((desc, i) => (
                            <li key={i} className={`${showBullets ? 'pl-1' : ''} text-justify`} style={{ marginBottom: `${data.spacing?.bullet ?? 1}mm` }}>
                              {onChange ? (
                                <InlineEdit 
                                  value={desc} 
                                  onChange={(val) => handleUpdate(`experience[${index}].description[${i}]`, val)}
                                  multiline
                                />
                              ) : (
                                desc
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>
              );
            case 'projects':
              return data.projects.length > 0 && (
                <section key="projects" style={{ marginBottom: `${data.spacing?.section ?? 10}mm` }}>
                  <div style={{ marginBottom: `${data.spacing?.titleBottom ?? 2}mm`, borderBottom: '1px solid black', paddingBottom: '2px' }}>
                    <h2 className="font-bold" style={{ fontSize: `${data.fontSizes.headings}pt` }}>
                      {onChange ? (
                        <InlineEdit 
                          value={title} 
                          onChange={(val) => handleUpdate(`sectionTitles.${section}`, val)}
                        />
                      ) : (
                        title
                      )}
                    </h2>
                  </div>
                  <div>
                    {data.projects.map((project, index) => (
                      <div key={project.id} className="break-inside-avoid" style={{ marginBottom: `${(data.spacing?.item ?? 2)}mm` }}>
                        <div className="flex justify-between items-baseline mb-1">
                          <div style={{ fontSize: `${data.fontSizes.subheadings}pt` }}>
                            <span className="font-bold">
                              {onChange ? (
                                <InlineEdit 
                                  value={project.title} 
                                  onChange={(val) => handleUpdate(`projects[${index}].title`, val)}
                                />
                              ) : (
                                project.title
                              )}
                            </span> 
                            {project.technologies && (
                              <span className="italic text-[#1f2937]"> | {onChange ? (
                                <InlineEdit 
                                  value={project.technologies} 
                                  onChange={(val) => handleUpdate(`projects[${index}].technologies`, val)}
                                />
                              ) : (
                                project.technologies
                              )}</span>
                            )}
                          </div>
                          <div className="font-medium whitespace-nowrap" style={{ fontSize: `${data.fontSizes.body}pt` }}>
                            {onChange ? (
                              <>
                                <InlineEdit 
                                  value={project.startDate} 
                                  onChange={(val) => handleUpdate(`projects[${index}].startDate`, val)}
                                /> {project.endDate ? (
                                  <>– <InlineEdit 
                                    value={project.endDate} 
                                    onChange={(val) => handleUpdate(`projects[${index}].endDate`, val)}
                                  /></>
                                ) : ''}
                              </>
                            ) : (
                              `${project.startDate} ${project.endDate ? `– ${project.endDate}` : ''}`
                            )}
                          </div>
                        </div>
                        <ul className={`${showBullets ? 'list-disc ml-5' : ''}`} style={{ fontSize: `${data.fontSizes.body}pt` }}>
                          {project.description.map((desc, i) => (
                            <li key={i} className={`${showBullets ? 'pl-1' : ''} text-justify`} style={{ marginBottom: `${data.spacing?.bullet ?? 1}mm` }}>
                              {onChange ? (
                                <InlineEdit 
                                  value={desc} 
                                  onChange={(val) => handleUpdate(`projects[${index}].description[${i}]`, val)}
                                  multiline
                                />
                              ) : (
                                desc
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>
              );
            case 'skills':
              return data.skills.length > 0 && (
                <section key="skills" style={{ marginBottom: `${data.spacing?.section ?? 10}mm` }}>
                  <div style={{ marginBottom: `${data.spacing?.titleBottom ?? 2}mm`, borderBottom: '1px solid black', paddingBottom: '2px' }}>
                    <h2 className="font-bold" style={{ fontSize: `${data.fontSizes.headings}pt` }}>
                      {onChange ? (
                        <InlineEdit 
                          value={title} 
                          onChange={(val) => handleUpdate(`sectionTitles.${section}`, val)}
                        />
                      ) : (
                        title
                      )}
                    </h2>
                  </div>
                  <div style={{ fontSize: `${data.fontSizes.body}pt` }}>
                    {data.skills.map((skillGroup, index) => (
                      <div key={index} className="flex break-inside-avoid" style={{ marginBottom: `${data.spacing?.bullet ?? 1}mm` }}>
                        <span className="font-bold w-48 shrink-0">
                          {onChange ? (
                            <InlineEdit 
                              value={skillGroup.category} 
                              onChange={(val) => handleUpdate(`skills[${index}].category`, val)}
                            />
                          ) : (
                            skillGroup.category
                          )}:
                        </span>
                        <span>
                          {onChange ? (
                            <InlineEdit 
                              value={skillGroup.items} 
                              onChange={(val) => handleUpdate(`skills[${index}].items`, val)}
                              multiline
                            />
                          ) : (
                            skillGroup.items
                          )}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
              );
            case 'education':
              return data.education.length > 0 && (
                <section key="education" style={{ marginBottom: `${data.spacing?.section ?? 10}mm` }}>
                  <div style={{ marginBottom: `${data.spacing?.titleBottom ?? 2}mm`, borderBottom: '1px solid black', paddingBottom: '2px' }}>
                    <h2 className="font-bold" style={{ fontSize: `${data.fontSizes.headings}pt` }}>
                      {onChange ? (
                        <InlineEdit 
                          value={title} 
                          onChange={(val) => handleUpdate(`sectionTitles.${section}`, val)}
                        />
                      ) : (
                        title
                      )}
                    </h2>
                  </div>
                  <div>
                    {data.education.map((edu, index) => (
                      <div key={edu.id} className="break-inside-avoid" style={{ marginBottom: `${(data.spacing?.item ?? 2)}mm` }}>
                        <div className="flex justify-between items-baseline">
                          <div className="font-bold" style={{ fontSize: `${data.fontSizes.subheadings}pt` }}>
                            {onChange ? (
                              <InlineEdit 
                                value={edu.institution} 
                                onChange={(val) => handleUpdate(`education[${index}].institution`, val)}
                              />
                            ) : (
                              edu.institution
                            )}
                          </div>
                          <div className="font-medium whitespace-nowrap" style={{ fontSize: `${data.fontSizes.body}pt` }}>
                            {onChange ? (
                              <>
                                <InlineEdit 
                                  value={edu.startDate} 
                                  onChange={(val) => handleUpdate(`education[${index}].startDate`, val)}
                                /> – <InlineEdit 
                                  value={edu.endDate} 
                                  onChange={(val) => handleUpdate(`education[${index}].endDate`, val)}
                                />
                              </>
                            ) : (
                              `${edu.startDate} – ${edu.endDate}`
                            )}
                          </div>
                        </div>
                        <div className="flex justify-between items-baseline" style={{ fontSize: `${data.fontSizes.body}pt` }}>
                          <div className="italic">
                            {onChange ? (
                              <InlineEdit 
                                value={edu.degree} 
                                onChange={(val) => handleUpdate(`education[${index}].degree`, val)}
                              />
                            ) : (
                              edu.degree
                            )}
                          </div>
                          <div className="italic">
                            {onChange ? (
                              <InlineEdit 
                                value={edu.location} 
                                onChange={(val) => handleUpdate(`education[${index}].location`, val)}
                              />
                            ) : (
                              edu.location
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              );
            case 'certifications':
              return data.certifications.length > 0 && (
                <section key="certifications" style={{ marginBottom: `${data.spacing?.section ?? 10}mm` }}>
                  <div style={{ marginBottom: `${data.spacing?.titleBottom ?? 2}mm`, borderBottom: '1px solid black', paddingBottom: '2px' }}>
                    <h2 className="font-bold" style={{ fontSize: `${data.fontSizes.headings}pt` }}>
                      {onChange ? (
                        <InlineEdit 
                          value={title} 
                          onChange={(val) => handleUpdate(`sectionTitles.${section}`, val)}
                        />
                      ) : (
                        title
                      )}
                    </h2>
                  </div>
                  <ul className={`${showBullets ? 'list-disc ml-5' : ''}`} style={{ fontSize: `${data.fontSizes.body}pt` }}>
                    {data.certifications.map((cert, index) => (
                      <li key={index} className={`${showBullets ? 'pl-1' : ''} break-inside-avoid`} style={{ marginBottom: `${data.spacing?.bullet ?? 1}mm` }}>
                        {onChange ? (
                          <InlineEdit 
                            value={cert} 
                            onChange={(val) => handleUpdate(`certifications[${index}]`, val)}
                            multiline
                          />
                        ) : (
                          cert
                        )}
                      </li>
                    ))}
                  </ul>
                </section>
              );
            default:
              return null;
          }
        })}
      </div>
    </div>
  );
};
