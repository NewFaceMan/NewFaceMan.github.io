import { career } from "@/data/career";
import {
  profile,
  about,
  projects,
  skills,
  certifications,
  education,
  profileDetail,
  contact,
  securityExperience,
} from "@/data/portfolio";
import FormattedText, { boldArrows } from "@/components/FormattedText";

export default function PdfPage() {
  const tracer = projects.find((p) => p.id === "tracer")!;
  const securityBot = projects.find((p) => p.id === "security-bot")!;

  // Gather all troubleshooting cases
  const allTroubleshooting = projects.flatMap((p) =>
    p.troubleshooting.map((ts) => ({
      projectTitle: p.title,
      ...ts,
    }))
  );

  return (
    <div className="mx-auto max-w-[210mm] text-[11px] leading-[1.5] text-gray-900">
      {/* ==================== Page 1: Profile & About ==================== */}
      <section className="pdf-page">
        {/* Header */}
        <header className="mb-4 border-b-2 border-gray-800 pb-3">
          <h1 className="text-[28px] font-bold tracking-tight">
            {profile.name}
          </h1>
          <p className="mt-0.5 text-[14px] font-medium text-gray-600">
            {profile.title}
          </p>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-0.5 text-[10px] text-gray-500">
            <span>{profile.email}</span>
            <a href={profile.github} className="underline">
              GitHub
            </a>
            <a href={profile.linkedin} className="underline">
              LinkedIn
            </a>
            <a href={profile.blog} className="underline">
              Blog
            </a>
          </div>
        </header>

        <div className="pdf-no-break mb-4">
          <h2 className="mb-1.5 text-[13px] font-bold text-gray-800 uppercase tracking-wide border-b border-gray-300 pb-0.5">
            01. Career
          </h2>
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 text-[11px]">
            <span className="font-semibold">{career.company}</span>
            <span className="text-gray-700">{career.team}</span>
            <span className="ml-auto whitespace-nowrap text-gray-600">{career.period}</span>
          </div>
        </div>

        {/* Value Proposition */}
        <div className="pdf-no-break mb-4">
          <h2 className="mb-1.5 text-[13px] font-bold text-gray-800 uppercase tracking-wide border-b border-gray-300 pb-0.5">
            About
          </h2>
          <p className="text-[10.5px] text-gray-700 mb-2">
            {about.narrative}
          </p>
          <p className="text-[11px] font-semibold text-gray-800 mb-2 break-keep text-balance">
            {about.valueProposition}
          </p>
          <div className="space-y-1">
            {about.keyStrengths.map((s, i) => (
              <div key={i} className="text-[10.5px] text-gray-700 break-keep text-pretty">
                <span className="font-semibold text-gray-800">{s.label}</span>
                {" — "}
                {s.detail}
              </div>
            ))}
          </div>
        </div>

        {/* Highlights */}
        <div className="pdf-no-break mb-4">
          <h2 className="mb-1.5 text-[13px] font-bold text-gray-800 uppercase tracking-wide border-b border-gray-300 pb-0.5">
            핵심 역량
          </h2>
          <ul className="list-disc pl-4 space-y-0.5 text-[10.5px] text-gray-700">
            {about.highlights.map((h, i) => (
              <li key={i}>{h}</li>
            ))}
          </ul>
        </div>

        {/* Two-column: Education/Career + Certifications */}
        <div className="grid grid-cols-2 gap-6">
          {/* Left: Profile Detail */}
          <div className="pdf-no-break">
            <h2 className="mb-1.5 text-[13px] font-bold text-gray-800 uppercase tracking-wide border-b border-gray-300 pb-0.5">
              학력 및 활동
            </h2>
            <ul className="space-y-1 text-[10.5px] text-gray-700">
              <li>
                <span className="font-semibold">
                  {profileDetail.education}
                </span>
              </li>
              <li>
                <span className="font-semibold">{profileDetail.military}</span>
              </li>
              {profileDetail.activities.map((a, i) => (
                <li key={i}>{a}</li>
              ))}
            </ul>
          </div>

          {/* Right: Certifications */}
          <div className="pdf-no-break">
            <h2 className="mb-1.5 text-[13px] font-bold text-gray-800 uppercase tracking-wide border-b border-gray-300 pb-0.5">
              자격증
            </h2>
            <ul className="space-y-0.5 text-[10.5px] text-gray-700">
              {certifications.map((c, i) => (
                <li key={i}>
                  <span className="font-semibold">{c.name}</span>{" "}
                  <span className="text-gray-500">({c.status})</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ==================== Page 2: TRACER Project ==================== */}
      <section className="pdf-page">
        <h2 className="mb-3 text-[16px] font-bold text-gray-800 uppercase tracking-wide border-b-2 border-gray-800 pb-1">
          02. Project Experience
        </h2>

        <div className="pdf-no-break mb-2">
          <div className="flex items-baseline gap-2">
            <span className="text-[11px] text-amber-600 font-bold">★</span>
            <h3 className="text-[14px] font-bold text-gray-900">
              {tracer.title}
            </h3>
            <span className="text-[10px] font-semibold text-amber-600">
              ({tracer.award})
            </span>
          </div>
          <p className="text-[10px] text-gray-500 mt-0.5">
            {tracer.subtitle}
          </p>

          {/* Metadata */}
          <div className="flex flex-wrap gap-x-3 text-[9px] text-gray-500 mt-1 mb-2">
            <span>{tracer.period}</span>
            <span>|</span>
            <span>{tracer.role}</span>
            {tracer.teamSize && (
              <>
                <span>|</span>
                <span>{tracer.teamSize}</span>
              </>
            )}
            {tracer.contribution && (
              <>
                <span>|</span>
                <span>기여도 {tracer.contribution}</span>
              </>
            )}
          </div>

          {/* P/A/R */}
          <div className="space-y-1.5 text-[10.5px] text-gray-700 mb-2 [&>div]:flex [&>div]:items-start [&>div>span]:shrink-0">
            <div>
              <span className="font-bold text-red-600 text-[9px] uppercase mr-1">
                Problem:
              </span>
              <FormattedText
                text={tracer.problem}
                className="inline-block align-top text-[10.5px]"
              />
            </div>
            <div>
              <span className="font-bold text-blue-600 text-[9px] uppercase mr-1">
                Action:
              </span>
              <FormattedText
                text={tracer.action}
                className="inline-block align-top text-[10.5px]"
              />
            </div>
            <div>
              <span className="font-bold text-green-600 text-[9px] uppercase mr-1">
                Result:
              </span>
              <FormattedText
                text={tracer.result}
                className="inline-block align-top text-[10.5px]"
              />
            </div>
          </div>

          {/* Features */}
          <ul className="list-disc pl-4 space-y-0.5 text-[10.5px] text-gray-700 mb-2">
            {tracer.features.map((f, i) => (
              <li key={i}>{boldArrows(f)}</li>
            ))}
          </ul>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-1 mb-2">
            {tracer.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded bg-gray-100 px-1.5 py-0.5 text-[9px] font-medium text-gray-600 border border-gray-200"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* SecOps Relevance */}
          <div className="text-[10px] text-gray-500 italic flex items-start gap-1">
            <span className="shrink-0">SecOps 연관성:</span>
            <FormattedText
              text={tracer.jobRelevance}
              className="inline-block align-top text-[10px]"
            />
          </div>
        </div>
      </section>

      {/* ==================== Page 3: Security Bot + Problem Solving ==================== */}
      <section className="pdf-page [&_.break-words>div+div]:mt-0.5">
        {/* Security Bot */}
        <h2 className="mb-3 text-[16px] font-bold text-gray-800 uppercase tracking-wide border-b-2 border-gray-800 pb-1">
          02. Project Experience (cont.)
        </h2>

        <div className="pdf-no-break mb-4">
          <div className="flex items-baseline gap-2">
            <h3 className="text-[14px] font-bold text-gray-900">
              {securityBot.title}
            </h3>
          </div>
          <p className="text-[10px] text-gray-500 mt-0.5">
            {securityBot.subtitle}
          </p>

          <div className="flex flex-wrap gap-x-3 text-[9px] text-gray-500 mt-1 mb-2">
            <span>{securityBot.period}</span>
            <span>|</span>
            <span>{securityBot.role}</span>
          </div>

          <div className="space-y-1.5 text-[10.5px] text-gray-700 mb-2 [&>div]:flex [&>div]:items-start [&>div>span]:shrink-0">
            <div>
              <span className="font-bold text-red-600 text-[9px] uppercase mr-1">
                Problem:
              </span>
              <FormattedText
                text={securityBot.problem}
                className="inline-block align-top text-[10.5px]"
              />
            </div>
            <div>
              <span className="font-bold text-blue-600 text-[9px] uppercase mr-1">
                Action:
              </span>
              <FormattedText
                text={securityBot.action}
                className="inline-block align-top text-[10.5px]"
              />
            </div>
            <div>
              <span className="font-bold text-green-600 text-[9px] uppercase mr-1">
                Result:
              </span>
              <FormattedText
                text={securityBot.result}
                className="inline-block align-top text-[10.5px]"
              />
            </div>
          </div>

          <ul className="list-disc pl-4 space-y-0.5 text-[10.5px] text-gray-700 mb-2">
            {securityBot.features.map((f, i) => (
              <li key={i}>{boldArrows(f)}</li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-1 mb-2">
            {securityBot.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded bg-gray-100 px-1.5 py-0.5 text-[9px] font-medium text-gray-600 border border-gray-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Problem Solving */}
        <h2 className="mb-2 text-[13px] font-bold text-gray-800 uppercase tracking-wide border-b border-gray-300 pb-0.5">
          03. Problem Solving
        </h2>

        {allTroubleshooting.map((ts, i) => (
          <div
            key={i}
            className="pdf-no-break text-[10px] text-gray-700 mb-2 pl-2 border-l-2 border-gray-300"
          >
            <span className="text-[9px] font-bold text-blue-600">
              [{ts.projectTitle}]
            </span>
            <div className="mt-1">
              <span className="font-semibold text-red-600">문제:</span>{" "}
              {ts.issue}
            </div>
            <div className="mt-0.5 flex items-start gap-1">
              <span className="shrink-0 font-semibold text-blue-600">과정:</span>
              <FormattedText
                text={ts.process}
                className="inline-block align-top text-[10px]"
              />
            </div>
            <div className="mt-0.5 flex items-start gap-1">
              <span className="shrink-0 font-semibold text-green-600">해결:</span>
              <FormattedText
                text={ts.resolution}
                className="inline-block align-top text-[10px]"
              />
            </div>
          </div>
        ))}
      </section>

      {/* ==================== Page 4: Security Experience + Skills + Education ==================== */}
      <section className="pdf-page">
        {/* Security Experience */}
        <div className="pdf-no-break mb-4">
          <h2 className="mb-2 text-[16px] font-bold text-gray-800 uppercase tracking-wide border-b-2 border-gray-800 pb-1">
            04. Security Experience
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {securityExperience.map((item) => (
              <div
                key={item.id}
                className="pdf-no-break border border-gray-200 rounded p-2.5"
              >
                <span className="text-[8px] font-bold text-blue-600 uppercase">
                  {item.category}
                </span>
                <h4 className="text-[10px] font-bold text-gray-900 mt-0.5 mb-1">
                  {item.title}
                </h4>
                <p className="text-[9px] text-gray-600 mb-1.5">
                  {boldArrows(item.description)}
                </p>
                <div className="flex flex-wrap gap-1 mb-1">
                  {item.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded bg-gray-100 px-1 py-0.5 text-[8px] text-gray-500 border border-gray-200"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
                <p className="text-[8px] text-gray-500 italic">
                  {item.outcome}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div className="pdf-no-break mb-4">
          <h2 className="mb-2 text-[13px] font-bold text-gray-800 uppercase tracking-wide border-b border-gray-300 pb-0.5">
            05. Skills
          </h2>

          <p className="text-[9px] font-bold text-blue-600 mb-1">주력 기술</p>
          <table className="w-full text-[10px] border-collapse mb-3">
            <tbody>
              {skills.filter(r => r.level === "core").map((row, i) => (
                <tr key={i} className="text-gray-700 border-t border-gray-200">
                  <td className="py-1 pr-3 font-semibold text-gray-800 w-[100px]">
                    {row.skill}
                  </td>
                  <td className="py-1">{row.experience}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <p className="text-[9px] font-bold text-gray-500 mb-1">활용 경험</p>
          <table className="w-full text-[10px] border-collapse">
            <tbody>
              {skills.filter(r => r.level === "experience").map((row, i) => (
                <tr key={i} className="text-gray-700 border-t border-gray-200">
                  <td className="py-1 pr-3 font-medium text-gray-800 w-[100px]">
                    {row.skill}
                  </td>
                  <td className="py-1 text-gray-500">{row.experience}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Education */}
        <div className="pdf-no-break mb-4">
          <h2 className="mb-2 text-[13px] font-bold text-gray-800 uppercase tracking-wide border-b border-gray-300 pb-0.5">
            교육 이수
          </h2>
          <table className="w-full text-[10px]">
            <thead>
              <tr className="text-left text-gray-500 border-b border-gray-200">
                <th className="pb-1 font-medium">교육명</th>
                <th className="pb-1 font-medium">주관</th>
                <th className="pb-1 font-medium">기간</th>
                <th className="pb-1 font-medium">비고</th>
              </tr>
            </thead>
            <tbody>
              {education.map((edu, i) => (
                <tr
                  key={i}
                  className="border-b border-gray-100 text-gray-700"
                >
                  <td className="py-1 pr-2 font-medium">{edu.institution}</td>
                  <td className="py-1 pr-2">{edu.organizer}</td>
                  <td className="py-1 pr-2 whitespace-nowrap">{edu.period}</td>
                  <td className="py-1">{edu.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Contact */}
        <div className="pdf-no-break">
          <h2 className="mb-1.5 text-[13px] font-bold text-gray-800 uppercase tracking-wide border-b border-gray-300 pb-0.5">
            Contact
          </h2>
          <p className="text-[10.5px] text-gray-700">
            {contact.message || <a href={'mailto:' + contact.email}>{contact.email}</a>}
          </p>
        </div>
      </section>
    </div>
  );
}
