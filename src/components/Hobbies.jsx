
function Hobbies() {
  // Interest entries are rendered inside the terminal-style presentation as numbered rows.
  const interests = [
    {
      number: '01',
      category: 'SCREEN TIME',
      text: "I crave sci-fi and dystopian movies, especially anything involving time travel. Consider me a Christopher Nolan glazer. Every now and then, I'll switch genres and watch an old rom-com just to feel nostalgic.",
    },
    {
      number: '02',
      category: 'DEHYDRATION DEPARTMENT',
      text: "By now it's pretty clear I'm into coffee. I love trying different roasts and random caffeinated drinks. I also collect energy drinks and occasionally go hunting around town for new flavours (yes, I count this as a hobby).",    },
    {
      number: '03',
      category: 'FUN LITTLE THINGS',
      text: "I watch a lot of stand-up and comedy shows like Kill Tony and Madhur Model. Kanan Gill, Biswa and Ari Matti are among my favourite comics. I'm a professional content consumer.",
    },
    {
      number: '04',
      category: 'THE TECH CORNER',
      text: "Tech YouTube is a regular part of my feed. Mrwhosetheboss, MKBHD and Linus Tech Tips are some of my go-to channels. Outside tech, I also keep up with car news and have a growing interest in overpriced perfumes and watches.",
    },
    {
      number: '05',
      category: 'MUSIC',
      text: 'My Spotify Wrapped would show The Weeknd, selective pop songs and a worrying amount of  "Emraan Hashmi Hits".',
    },
  ];

  return (
    <section id="hobbies" className="hobbies-section">

      <p className="section-eyebrow">09 / WHY NOT?</p>

      <div className="terminal-window">

        <div className="terminal-titlebar">
          <div className="terminal-controls" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>

          <span className="terminal-title">harsh@portfolio:~</span>
        </div>

        <div className="terminal-content">
          <p className="terminal-command">
            <span>harsh@portfolio</span>:~$ why-is-this-here.txt
          </p>

          <h2>
            Unserious <span className="title-accent">stuff.</span>
          </h2>

          <p className="terminal-intro">
            A little about Hobbies, interests and questionable priorities.
          </p>

          <div className="terminal-output">
            {interests.map((interest) => (
              <article className="interest-entry" key={interest.number}>
                <div className="interest-heading">
                  <span className="interest-number">
                    {interest.number}
                  </span>
                  <span className="interest-category">
                    {interest.category}
                  </span>
                </div>

                <p className="interest-text">
                  {interest.text}
                </p>
              </article>
            ))}
          </div>
          <p className="terminal-prompt">
            <span>harsh@portfolio</span>:~$ also, that was totally unnecessary.<br />
            bash: command not found... `[exit] connection closed.
          </p>
            
          <p className="terminal-prompt">
            <span>harsh@portfolio</span>:~$ <span className="terminal-cursor">_</span>
          </p>
        </div>

      </div>
    </section>
  );
}

export default Hobbies;