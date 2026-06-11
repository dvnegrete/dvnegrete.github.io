import './styles.css'

export const Iam = () => {
    const tecnologyInit = new Date("2008-01-02");
    const devInit = new Date("2021-04-10");

    const calcTime = (timeInit: Date) => {
        const today = new Date();
        const yearsExperience = today.getFullYear() - timeInit.getFullYear();
        const monthExperience = today.getMonth() - timeInit.getMonth();
        let years = yearsExperience;
        let month: number | null = monthExperience;
        let areThereMonths: string | null = "meses";
        if (month < 0) {
            years--;
            month += 12
        }
        if (month === 1) {
            areThereMonths = "mes"
        }
        if (month === 0) {
            month = null;
            areThereMonths = null;
        }
        return {
            years,
            month,
            areThereMonths,
        }
    }

    const timeOfDeveloper = () => {
        const { years, month, areThereMonths } = calcTime(devInit);
        return <span>{years} años {month} {areThereMonths}</span>;
    }

    const timeInTechnology = () => {
        const { years } = calcTime(tecnologyInit);
        return <span>{years}</span>;
    }

    return (
        <section className='section__Iam'>
            <figure>
                <img className='animate__animated animate__backInUp'
                    src="https://github-personal-dvn.s3.us-east-2.amazonaws.com/img/dev-me.jpg" alt="" />
            </figure>
            <div className="container__Iam animate__animated animate__backInRight">

                <p>Full Stack Developer con <span className='container__Iam--span'>{timeOfDeveloper()}</span> de experiencia construyendo productos web con TypeScript, React y Node.js. He trabajado en entornos financieros (Citibanamex), plataformas institucionales y proyectos propios, aplicando siempre <span className='container__Iam--span'>Clean Architecture</span>, principios SOLID y metodologías Scrum en equipos colaborativos.</p>

                <p>Formación en Ciencias de la Informática (IPN UPIICSA) y certificación  <span className='container__Iam--span'>Microsoft Azure Fundamentals (AZ-900)</span>. Llevo <span className='container__Iam--span'>{timeInTechnology()} años</span> involucrado en tecnología, desde proyectos personales hasta productos en producción.</p>

                <p>Comencé con el sitio web del  <span className='container__Iam--span'>CECATI 13</span>, proyecto que desarrollé en solitario y donde consolidé fundamentos sólidos de JavaScript, HTML y CSS. Esa experiencia me llevó a trabajar en <span className='container__Iam--span'>Agile Thought</span>, asignado la mayor parte del tiempo a proyectos en <span className='container__Iam--span'>Citibanamex Empresarial</span>, donde colaboré en equipos Frontend con estándares exigentes de calidad: testing con Jest (100% coverage), CI/CD con Jenkins, code reviews y flujos Scrum completos usando las herramientas Atlassian (JIRA, Confluence, Bitbucket).</p>

                <p>En el Frontend he trabajado con <span className='container__Iam--span'>React, Vue.js y Angular</span>, adaptándome a las necesidades de cada proyecto. Utilizo <span className='container__Iam--span'>TypeScript</span> en todos los proyectos posibles, y también trabajo con Astro para sitios orientados a contenido y StencilJS para Web Components.</p>

                <p>En el Backend desarrollo con <span className='container__Iam--span'>Node.js</span> usando Express.js y <span className='container__Iam--span'>NestJS</span>, aplicando Clean Architecture y Dependency Injection. Manejo bases de datos relacionales (MySQL, <span className='container__Iam--span'>PostgreSQL</span>) y no relacionales (MongoDB, Firebase), con experiencia en ORM como Prisma. He implementado autenticación con <span className='container__Iam--span'>OAuth 2.0</span> y JWT, incluyendo integración con Microsoft Entra ID en arquitecturas stateless.</p>

                <p>Mi stack principal de cloud es <span className='container__Iam--span'>Google Cloud Platform</span> (Cloud Run, Cloud Functions, Cloud Build, IAM, Secret Manager — 3+ años en producción). También he trabajado con Microsoft Azure (Functions, Blob Storage) y conozco los fundamentos y algunos servicios de AWS. Implemento <span className='container__Iam--span'>CI/CD</span> con GitHub Actions y GCP Cloud Build.</p>

                <p> La <span className='container__Iam--span'>IA generativa</span> es parte real de mi flujo de trabajo: uso <span className='container__Iam--span'>Claude Code</span> como asistente principal en el desarrollo para acelerar ciclos, revisar arquitectura y mantener calidad de código. También integro <span className='container__Iam--span'>APIs de LLMs</span> (Anthropic, OpenAI) directamente en aplicaciones para procesamiento inteligente de datos.</p>

            </div>
        </section>
    )
}