import { Composition, staticFile, type CalculateMetadataFunction } from 'remotion'
import { getVideoMetadata } from '@remotion/media-utils'
import { SCENES, type SceneId } from '../../scenes'
import { CtaCard, IntroCard, ProblemCard, SolutionCard } from './Cards'
import { Captioned } from './Captioned'
import { Thumb16x9, Thumb16x9B, Thumb4x5, Thumb9x16 } from './Thumbnails'
import { SocialCta, SocialHook, SocialProblem, SocialSolution } from './SocialCards'
import { FORMATS, SOCIAL_SCENES, segmentSeconds, type SocialFormat } from '../../social/script'

const SOCIAL_CARDS = { hook: SocialHook, problem: SocialProblem, solution: SocialSolution, cta: SocialCta } as const

/** Social card length from output/social/audio/durations.json (same rule as build-social.ts). */
function socialLength(card: keyof typeof SOCIAL_CARDS): CalculateMetadataFunction<Record<string, unknown>> {
  return async () => {
    const scene = SOCIAL_SCENES.find((s) => 'card' in s.source && s.source.card === card)!
    let spoken: number | undefined
    try {
      const durations = (await fetch(staticFile('social/audio/durations.json')).then((r) => r.json())) as Record<string, number>
      spoken = durations[scene.id]
    } catch {
      // No narration yet: use the minimum.
    }
    return { durationInFrames: Math.ceil(segmentSeconds(scene, spoken) * FPS) }
  }
}

const FPS = 30

/**
 * Card length = max(minSeconds, narration + 1.2 s), the same rule as demo/build-video.ts,
 * read from output/audio/durations.json (written by `npm run demo:voiceover`).
 */
function cardLength(id: SceneId): CalculateMetadataFunction<Record<string, unknown>> {
  return async () => {
    const scene = SCENES.find((s) => s.id === id)!
    let spoken = 0
    try {
      const durations = (await fetch(staticFile('audio/durations.json')).then((r) => r.json())) as Record<string, number>
      spoken = durations[id] ?? 0
    } catch {
      // No narration yet: fall back to the scene minimum.
    }
    return { durationInFrames: Math.ceil(Math.max(scene.minSeconds, spoken + 1.2) * FPS) }
  }
}

/**
 * Card compositions (1920x1080 @ 30 fps), rendered to out/<id>.mp4 and picked up by
 * demo/build-video.ts: intro, problem, solution, cta. "captioned" overlays animated
 * lower thirds on a finished video (optional; the build already draws captions).
 */
export function Root() {
  const card = { fps: FPS, width: 1920, height: 1080, durationInFrames: 10 * FPS, defaultProps: {} }
  return (
    <>
      <Composition id="intro" component={IntroCard} {...card} calculateMetadata={cardLength('intro')} />
      <Composition id="problem" component={ProblemCard} {...card} calculateMetadata={cardLength('problem')} />
      <Composition id="solution" component={SolutionCard} {...card} calculateMetadata={cardLength('solution')} />
      <Composition id="cta" component={CtaCard} {...card} calculateMetadata={cardLength('cta')} />
      {(Object.keys(FORMATS) as SocialFormat[]).flatMap((fmt) =>
        (Object.keys(SOCIAL_CARDS) as Array<keyof typeof SOCIAL_CARDS>).map((card) => (
          <Composition key={`s-${card}-${fmt}`} id={`s-${card}-${fmt}`} component={SOCIAL_CARDS[card]} fps={FPS}
            width={FORMATS[fmt].width} height={FORMATS[fmt].height} durationInFrames={5 * FPS} defaultProps={{}}
            calculateMetadata={socialLength(card)} />
        ))
      )}
      {/* Thumbnails / covers (render with `remotion still`). */}
      <Composition id="thumb-16x9" component={Thumb16x9} width={1280} height={720} fps={FPS} durationInFrames={1} defaultProps={{}} />
      <Composition id="thumb-16x9-b" component={Thumb16x9B} width={1280} height={720} fps={FPS} durationInFrames={1} defaultProps={{}} />
      <Composition id="thumb-4x5" component={Thumb4x5} width={1080} height={1350} fps={FPS} durationInFrames={1} defaultProps={{}} />
      <Composition id="thumb-9x16" component={Thumb9x16} width={1080} height={1920} fps={FPS} durationInFrames={1} defaultProps={{}} />
      <Composition id="captioned" component={Captioned} durationInFrames={60 * FPS} fps={FPS} width={1920} height={1080}
        defaultProps={{ src: 'final-demo.mp4', timelineFile: 'timeline.json', offsetSeconds: 0 }}
        calculateMetadata={async ({ props }) => {
          const { durationInSeconds } = await getVideoMetadata(staticFile(props.src))
          return { durationInFrames: Math.ceil(durationInSeconds * FPS) }
        }} />
    </>
  )
}
