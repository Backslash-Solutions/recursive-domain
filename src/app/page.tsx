import Link from 'next/link';
import { Fades } from '@/components/Fades';
import { Plate } from '@/components/Plate';
import { TrainingLoop } from '@/components/TrainingLoop';
import { contactHref, site } from '@/site.config';

export default function Home() {
  return (
    <main id="main" tabIndex={-1}>
      <Fades />
      <section data-page className="hero" aria-labelledby="title">
        <h1 id="title"><span>Expertise belongs </span><span>to those who </span><span>earned it.</span></h1>
        <div className="lede">
          <p>We build reinforcement learning environments around your workflows, define success with your experts, and train <span className="whole">open-weight</span> models to that standard. You run the result on infrastructure you control.</p>
          <p className="actions"><a className="button" href={contactHref}>Talk to us</a>{site.showPhilosophy && <Link className="link" href="/philosophy/">Our philosophy</Link>}</p>
        </div>
        <figure className="plate">
          <Plate name="convergence" lively label="Engraved drawing of eleven ruled surfaces, each made of straight hairlines. They gather from the left, pass through one off-centre point, and open to the right in a new arrangement." />
          <figcaption>Fig. 1. Convergence <span>Eleven surfaces share one point.</span></figcaption>
        </figure>
      </section>

      <section data-page className="split" aria-labelledby="knowledge-title">
        <h2 id="knowledge-title">The most valuable knowledge is already inside your organization.</h2>
        <div className="prose">
          <p>It lives in the decisions your experts make, the exceptions they recognize, and the processes they have spent years refining.</p>
          <p>Much of that knowledge has never been written down. Very little of it appears in the public datasets used to train <span className="whole">general-purpose</span> AI.</p>
          <p>We build environments that let models learn directly from that expertise.</p>
        </div>
      </section>

      <section className="approach" id="approach" aria-labelledby="approach-title">
        <div data-page className="steps">
        <h2 id="approach-title"><span>How expertise </span><span>becomes intelligence.</span></h2>
        <ol>
          <li>
            <figure><Plate name="first" label="A twisted band drawn as an open frame, with only a few lines." /><figcaption>Fig. 2. First state</figcaption></figure>
            <h3>Recreate the work</h3>
            <p>We build custom reinforcement learning environments from your real workflows, complete with the tools, the constraints and the criteria that separate good work from bad.</p>
          </li>
          <li>
            <figure><Plate name="second" label="The same band with more lines laid in, now solid enough to hide its own far side." /><figcaption>Fig. 3. Second state</figcaption></figure>
            <h3>Train against expert judgment</h3>
            <p>Your experts define what success looks like. We turn their judgment into rewards, verifiable wherever the work allows it, and <span className="whole">open-weight</span> models improve against them through practice.</p>
          </li>
          <li>
            <figure><Plate name="third" label="The finished band, shaded by hundreds of fine lines that all pass through one red point." /><figcaption>Fig. 4. Final state. A Möbius band, ruled in straight lines through one point.</figcaption></figure>
            <h3>Deploy and improve</h3>
            <p>Run the model on your own servers or in a private cloud you control. We measure it on held-out tasks, and new feedback goes back into the environment as your work changes.</p>
          </li>
        </ol>
        </div>
        <TrainingLoop />
      </section>

      <section data-page className="independence" aria-labelledby="independence-title">
        <div className="split">
          <h2 id="independence-title">Intelligence is too important to centralize.</h2>
          <div className="prose">
            <p>More and more of the world’s work may soon depend on models controlled by a small number of companies. They set the price. They decide what the model will do, and when the one you rely on is retired.</p>
            <p>A provider can keep every promise it makes and still hold all of those decisions. We believe they belong with the people who know the work.</p>
          </div>
        </div>
        <dl>
          <div><dt>Model control</dt><dd>Keep and operate your own fine-tuned model weights.</dd></div>
          <div><dt>Data privacy</dt><dd>Keep sensitive workflows within infrastructure you control.</dd></div>
          <div><dt>Operational independence</dt><dd>Choose when to update a model, replace it, or leave it running as it is.</dd></div>
          <div><dt>Economic autonomy</dt><dd>Reduce your exposure to API pricing and to decisions made by a provider.</dd></div>
        </dl>
        {site.showPhilosophy && <p><Link className="link" href="/philosophy/">Read our philosophy</Link></p>}
      </section>

      <section data-page className="contact" id="contact" tabIndex={-1} aria-labelledby="contact-title">
        <h2 id="contact-title">Build intelligence you can keep.</h2>
        <div className="prose">
          <p>We want to work with organizations whose most valuable problems call for deep expertise. Tell us about the work only your people can judge.</p>
          <p className="actions"><a className="button" href={contactHref}>Get in touch</a> <a className="link" href={contactHref}>{site.email}</a></p>
        </div>
      </section>
    </main>
  );
}
