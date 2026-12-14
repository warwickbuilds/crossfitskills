import { Pause, Play, SquarePlay } from 'lucide-react-native';
import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';
import Svg, { Circle, Line, Path } from 'react-native-svg';

import { openGuide } from '@/components/GuideList';
import { Text } from '@/components/ui';
import { DEFAULT_VIEW, loopLength, momentAt, sceneAt, startOf, videoSearchUrl, type Demo } from '@/lib/demos';
import { drawScene, type Tone } from '@/lib/drawing';
import { useTheme } from '@/theme/ThemeProvider';
import { layout, radius, space } from '@/theme/tokens';

/** About 30 frames a second is plenty for a stick figure. */
const TICK_MS = 33;

/**
 * The moving picture for a step: a stick figure looping through the drill
 * with a cue for each position. Tap the picture to pause, tap a dot to go to
 * that position. With reduce motion on, it stays still and the dots step
 * through the positions.
 */
export function StepDemo({ demo, label }: { demo: Demo; label: string }) {
  const { colors } = useTheme();
  const reduced = useReducedMotion();
  const loop = loopLength(demo);
  const animates = loop > 0 && !reduced;
  const [playing, setPlaying] = useState(true);
  const [ms, setMs] = useState(0);
  const clock = useRef({ base: 0, at: 0 });

  useEffect(() => {
    if (!animates || !playing) return;
    clock.current = { base: ms, at: Date.now() };
    const id = setInterval(() => setMs(clock.current.base + Date.now() - clock.current.at), TICK_MS);
    return () => clearInterval(id);
    // Restart the clock only when play state changes; `ms` is read once as the starting point.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [animates, playing]);

  const moment = momentAt(demo, ms);
  const { pose, props } = sceneAt(demo, moment);
  const shapes = drawScene(demo, pose, props);
  const view = demo.view ?? DEFAULT_VIEW;
  const tone: Record<Tone, string> = {
    ink: colors.text,
    far: colors.muted,
    prop: colors.muted,
    cue: colors.text,
  };
  const n = demo.frames.length;

  const goTo = (i: number) => {
    setMs(startOf(demo, i));
    setPlaying(false);
  };

  return (
    <View style={styles.wrap}>
      <Pressable
        onPress={() => animates && setPlaying((p) => !p)}
        accessibilityRole={animates ? 'button' : 'image'}
        accessibilityLabel={`${label}. ${demo.frames.map((fr) => fr.cue).join('. ')}`}
        accessibilityHint={animates ? (playing ? 'Pauses the picture' : 'Plays the picture') : undefined}
        style={[styles.stage, { backgroundColor: colors.track }]}>
        <Svg width="100%" height="100%" viewBox={view.join(' ')}>
          {shapes.map((s, i) => {
            const c = tone[s.tone];
            const op = s.tone === 'prop' ? 0.75 : 1;
            if (s.s === 'line')
              return (
                <Line
                  key={i}
                  x1={s.x1}
                  y1={s.y1}
                  x2={s.x2}
                  y2={s.y2}
                  stroke={c}
                  strokeOpacity={op}
                  strokeWidth={s.w}
                  strokeLinecap="round"
                />
              );
            if (s.s === 'circle')
              return (
                <Circle
                  key={i}
                  cx={s.cx}
                  cy={s.cy}
                  r={s.r}
                  stroke={c}
                  strokeOpacity={op}
                  strokeWidth={s.w}
                  fill={s.fill ? c : 'none'}
                  fillOpacity={op}
                />
              );
            return (
              <Path
                key={i}
                d={s.d}
                stroke={c}
                strokeOpacity={op}
                strokeWidth={s.w}
                strokeLinejoin="round"
                strokeLinecap="round"
                fill={s.fill ? c : 'none'}
              />
            );
          })}
        </Svg>
        {animates ? (
          <View style={styles.playState} pointerEvents="none">
            {playing ? <Pause size={14} color={colors.muted} /> : <Play size={14} color={colors.muted} />}
          </View>
        ) : null}
      </Pressable>
      <Text variant="label" accessibilityLiveRegion="polite">
        {n > 1 ? `${moment.cue + 1}. ` : ''}
        {demo.frames[moment.cue].cue}
      </Text>
      {n > 1 ? (
        <View style={styles.dots}>
          {demo.frames.map((fr, i) => (
            <Pressable
              key={i}
              onPress={() => goTo(i)}
              hitSlop={6}
              accessibilityRole="button"
              accessibilityLabel={`Position ${i + 1}: ${fr.cue}`}
              style={styles.dotTap}>
              <View
                style={[
                  styles.dot,
                  {
                    backgroundColor: i === moment.cue ? colors.text : colors.line,
                  },
                ]}
              />
            </Pressable>
          ))}
        </View>
      ) : null}
    </View>
  );
}

/** Opens a YouTube search for the step, for real-world demos to go with the picture. */
export function VideoSearchLink({ skillName, stepTitle }: { skillName: string; stepTitle: string }) {
  const { colors } = useTheme();
  return (
    <Pressable
      onPress={() => openGuide(videoSearchUrl(skillName, stepTitle))}
      accessibilityRole="link"
      accessibilityLabel={`Find videos of ${stepTitle}`}
      accessibilityHint="Opens a YouTube search in the browser"
      style={({ pressed }) => [styles.video, pressed && { opacity: 0.7 }]}>
      <SquarePlay size={16} strokeWidth={1.8} color={colors.muted} />
      <Text variant="label" muted>
        Find videos of this step
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: space[2], marginTop: space[2] },
  stage: {
    width: '100%',
    maxWidth: 280,
    aspectRatio: 1,
    borderRadius: radius.md,
    overflow: 'hidden',
    alignSelf: 'center',
  },
  playState: { position: 'absolute', right: space[2], top: space[2] },
  dots: { flexDirection: 'row', gap: space[1], flexWrap: 'wrap' },
  dotTap: {
    minWidth: 32,
    minHeight: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: { width: 8, height: 8, borderRadius: 4 },
  video: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[2],
    minHeight: layout.minTap,
  },
});
