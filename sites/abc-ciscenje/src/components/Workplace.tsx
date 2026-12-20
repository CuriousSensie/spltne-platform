import Image from "next/image";
import desk from "@/assets/desk.png";
import type { WebsiteContent } from "@/content";

function Tools({ general }: { general: boolean }) {
  return (
    <svg viewBox="0 0 154 108" aria-hidden="true" stroke="currentColor" strokeWidth="3.1" strokeLinejoin="round" strokeLinecap="round" fill="none">
      <ellipse cx="82" cy="96" rx="66" ry="5" stroke="none" fill="currentColor" opacity=".15" />
      <circle cx="76" cy="57" r="45" fill="var(--yellow)" stroke="none" />
      {general ? <>
        <path fill="white" d="M34 12h80v83H34z" />
        <path d="M43 21h62v65H43zM74 21v65" />
        <g fill="var(--frost)">
          {[20,29,38].map(y => <path key={y} d={`M31 ${y}h86l4 9H27Z`}/>)}
        </g>
        <path d="M48 20v42M38 20v20" /><circle cx="48" cy="63" r="3" fill="var(--yellow)" />
        <g transform="rotate(23 106 78)">
          <path d="M76 61h59v7H76z" fill="white"/>
          <path d="M96 68h18l-4 13v17h-10V81Z" fill="var(--green)" />
        </g>
        <path d="m54 81 10-10m17-14 6-6" />
      </> : <>
        <path fill="white" d="M42 95V7h56v88Z" />
        <path fill="var(--frost)" d="M48 95V14l41 7v74Z" />
        <path d="M76 59h8" /><circle cx="82" cy="59" r="2" />
        <path d="M94 61q0-27 19-27t19 27"/>
        <path d="M91 60h44l-6 35H97Z" fill="var(--green)" />
        <path d="M88 56h49v8H88Z" fill="white" />
        <path d="m115 67 13-50" strokeWidth="6" />
        <path d="M121 82q4-13 10-7t8 7l-1 12h-23Z" fill="var(--yellow)"/>
        <path d="M17 90V73l7-10V46h13v17l5 8v24H17Z" fill="white" />
        <path d="M11 45h27v9H22v-4H11ZM17 74h25v12H17Z" fill="var(--green)" />
      </>}
      <path d="M14 95h129M11 21q9 0 9-10 0 10 9 10-9 0-9 10 0-10-9-10Z" fill="var(--yellow)" />
    </svg>
  );
}

export function Workplace({ copy }: { copy: WebsiteContent["workplace"] }) {
  return <section data-section="pisarna" className="workplace" aria-labelledby="office">
    <div className="wrap">
      <div className="workHead">
        <Image src={desk} alt={copy.alt} sizes="(max-width:860px) 100vw, 54vw" />
        <div>
          <h2 id="office">{copy.title}</h2>
          <p>{copy.intro}</p>
        </div>
      </div>
      <div className="spread">
        {[copy.regular, copy.thorough].map(({ name, tasks }, index) => (
          <article key={name}>
            <div><h3>{name}</h3><Tools general={index === 1} /></div>
            <ul>
              {tasks.map(task => <li key={task}>
                <svg aria-hidden="true" viewBox="0 0 26 26">
                  <circle cx="12" cy="14" r="10" fill="var(--yellow)" />
                  <path d="m6 13 6 6L23 5" fill="none" stroke="var(--ink)" strokeWidth="3" />
                </svg>
                {task}
              </li>)}
            </ul>
          </article>
        ))}
      </div>
      <details>
        <summary>{copy.question}<span aria-hidden="true" /></summary>
        <p>{copy.answer}</p>
      </details>
    </div>
  </section>;
}
