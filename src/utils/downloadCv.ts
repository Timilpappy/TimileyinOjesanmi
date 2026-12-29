import {
  CAPABILITIES,
  PROJECTS,
  STACK_TOOLS,
} from '../data/portfolioData';
import { getDefaultCvData, PortfolioCvData } from './cvStore';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function downloadCvDocument(
  cv?: PortfolioCvData,
  projectList?: { title: string; subtitle: string; category: string; summary: string }[]
): void {
  const data = cv ?? getDefaultCvData();
  const projectsToRender = projectList && projectList.length > 0 ? projectList : PROJECTS;

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(data.name)} — CV</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #111827; max-width: 780px; margin: 40px auto; padding: 0 24px; line-height: 1.55; }
    h1 { font-size: 28px; margin: 0 0 6px; letter-spacing: -0.02em; }
    h2 { font-size: 13px; text-transform: uppercase; letter-spacing: 0.08em; color: #1d4ed8; border-bottom: 1px solid #e5e7eb; padding-bottom: 6px; margin: 28px 0 14px; }
    .meta { color: #4b5563; font-size: 13px; margin-bottom: 16px; }
    .item { margin-bottom: 14px; }
    .row { display: flex; justify-content: space-between; gap: 16px; align-items: baseline; }
    .title { font-weight: 600; font-size: 15px; }
    .period { color: #6b7280; font-size: 12px; white-space: nowrap; }
    .sub { color: #4b5563; font-size: 13px; }
    p { margin: 4px 0 0; font-size: 13.5px; color: #374151; }
    .projects { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
    .card { border: 1px solid #e5e7eb; border-radius: 8px; padding: 12px; }
    @media print { body { margin: 20px auto; } }
  </style>
</head>
<body>
  <h1>${escapeHtml(data.name)}</h1>
  <div class="meta">${escapeHtml(data.roles)} · ${escapeHtml(data.email)}${
    data.whatsapp ? ` · WhatsApp: ${escapeHtml(data.whatsapp)}` : ''
  }</div>
  <p>${escapeHtml(data.bio)}</p>

  <h2>Experience</h2>
  ${data.experience
    .map(
      (exp) => `<div class="item">
      <div class="row"><span class="title">${escapeHtml(exp.role)}</span><span class="period">${escapeHtml(exp.period)}</span></div>
      <div class="sub">${escapeHtml(exp.company)} · ${escapeHtml(exp.location)}</div>
      <p>${escapeHtml(exp.summary)}</p>
    </div>`
    )
    .join('')}

  <h2>Education</h2>
  ${data.education
    .map(
      (edu) => `<div class="item">
      <div class="row"><span class="title">${escapeHtml(edu.degree)}</span><span class="period">${escapeHtml(edu.period)}</span></div>
      <div class="sub">${escapeHtml(edu.institution)}</div>
      <p>${escapeHtml(edu.details)}</p>
    </div>`
    )
    .join('')}

  <h2>Selected Projects</h2>
  <div class="projects">
    ${projectsToRender
      .map(
        (proj) => `<div class="card">
        <div class="title">${escapeHtml(proj.title)}</div>
        <div class="sub">${escapeHtml(proj.subtitle)} · ${escapeHtml(proj.category)}</div>
        <p>${escapeHtml(proj.summary)}</p>
      </div>`
      )
      .join('')}
  </div>

  <h2>Core Disciplines</h2>
  <p>${CAPABILITIES.map((c) => escapeHtml(c.title)).join(' · ')}</p>

  <h2>Tools &amp; Technologies</h2>
  <p>${STACK_TOOLS.map((t) => `${escapeHtml(t.name)} (${escapeHtml(t.shortDesc)})`).join(' · ')}</p>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${data.name.replace(/\s+/g, '_')}_CV.html`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
