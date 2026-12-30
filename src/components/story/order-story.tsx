import { stages } from "@/data/sample-order";
import { staticKit } from "./kit";
import { PinnedStoryLoader } from "./pinned-story-loader";
import { ScreenFrame, StageScreen } from "./stage-screens";
import { StoryStrip } from "./story-strip";

export function OrderStory() {
  return (
    <section
      id="order-story"
      aria-labelledby="story-title"
      className="scroll-mt-(--header-h) bg-stage"
    >
      <div className="shell grid gap-6 pt-16 pb-12 sm:pt-24 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <h2
          id="story-title"
          className="max-w-[14ch] text-[clamp(2.4rem,6vw,5.25rem)] leading-[0.96] font-extrabold [font-stretch:88%]"
        >
          Follow one order from enquiry to paid
        </h2>
        <div className="lg:pb-2">
          <p className="max-w-[42ch] text-lg text-muted">
            It is one record all the way through. Each team adds its part, and nobody copies it into
            another sheet.
          </p>
          <a
            href="#after-story"
            className="mt-2 inline-flex min-h-11 items-center font-semibold text-link underline decoration-2 underline-offset-4"
          >
            Skip the story
          </a>
        </div>
      </div>

      <div className="story-list pb-20">
        <StoryStrip />
        <ol className="shell mt-6 grid max-w-3xl gap-16">
          {stages.map((stage, i) => (
            <li key={stage.id} data-stage={i} className="scroll-mt-40">
              <h3 className="relative z-10 flex items-baseline gap-3 text-4xl font-extrabold [font-stretch:110%]">
                <span className="record text-2xl text-muted">{i + 1}</span>
                {stage.name}
              </h3>
              <p className="relative z-10 mt-3 mb-5 max-w-[46ch]">{stage.text}</p>
              <ScreenFrame title={stage.screen}>
                <StageScreen id={stage.id} kit={staticKit} />
              </ScreenFrame>
            </li>
          ))}
        </ol>
      </div>

      <div className="story-pinned h-[620vh]">
        <PinnedStoryLoader />
      </div>
      <div id="after-story" tabIndex={-1} className="outline-none" />
    </section>
  );
}
