import { router } from 'expo-router';
import { ArrowLeftRight, Check, Crosshair, ListChecks, Medal, Settings } from 'lucide-react-native';
import { ScrollView, StyleSheet, View } from 'react-native';

import { BackupReminder } from '@/components/BackupCard';
import { RecordButton } from '@/components/RecordButton';
import { UpdateBanner } from '@/components/UpdateBanner';
import { VideoThumb } from '@/components/VideoThumb';
import { ArcGauge, Badge, Button, Card, IconButton, Screen, Text } from '@/components/ui';
import { setStepDone } from '@/db/skills';
import { useSkillGroups, useVideos, type SkillWithProgress } from '@/hooks/data';
import { useSkillActions } from '@/hooks/skillActions';
import { CATEGORY_LABELS } from '@/lib/catalog';
import { PRACTICE_NOTE } from '@/lib/coaching';
import { formatShortDate } from '@/lib/dates';
import { hapticSuccess } from '@/lib/haptics';
import { ago, defaultComparePair, focusDay, retestDue } from '@/lib/skills';
import { useTheme } from '@/theme/ThemeProvider';
import { space } from '@/theme/tokens';

/** The Focus tab: the one skill you're working on, its current step and your latest videos. */
export default function FocusScreen() {
  const { focus, next, mastered } = useSkillGroups();
  const day = focus ? focusDay(focus.focusedAt) : null;

  return (
    <Screen
      eyebrow={focus ? (day ? `Day ${day} of focus` : 'In focus') : 'CrossFit Skills'}
      title={focus ? focus.name : 'Pick a skill'}
      right={<IconButton icon={Settings} accessibilityLabel="Settings" onPress={() => router.push('/settings')} />}>
      <UpdateBanner />
      <BackupReminder />
      {focus ? <FocusSkill skill={focus} /> : <NoFocus next={next} masteredCount={mastered.length} />}
    </Screen>
  );
}

function FocusSkill({ skill }: { skill: SkillWithProgress }) {
  const { colors } = useTheme();
  const { done, total, next } = skill.progress;
  const allDone = total > 0 && done === total;
  const videos = useVideos(skill.id);
  const pair = defaultComparePair(videos);
  const { master: masterSkill } = useSkillActions();
  const retestGap = retestDue(skill.focusedAt, videos[0]?.recordedAt);

  const tickOff = () => {
    if (!next) return;
    hapticSuccess();
    void setStepDone(next.id, true);
  };

  const master = () => masterSkill(skill, () => router.push('/skills'));

  return (
    <>
      <Card>
        <View style={styles.gaugeRow}>
          <ArcGauge progress={skill.progress.ratio} color={colors.focus} size={132} stroke={12}>
            <Text variant="metric">{total > 0 ? `${done}/${total}` : '–'}</Text>
            <Text variant="caption" muted>
              steps
            </Text>
          </ArcGauge>
          <View style={styles.gaugeText}>
            <Badge label={CATEGORY_LABELS[skill.category]} tone="focus" dot />
            {skill.standard ? (
              <>
                <Text variant="label" muted>
                  Mastered when
                </Text>
                <Text variant="bodyMedium">{skill.standard}</Text>
              </>
            ) : (
              <Text variant="label" muted>
                {skill.summary}
              </Text>
            )}
          </View>
        </View>
      </Card>

      {next ? (
        <Card>
          <Text variant="eyebrow" color={colors.focus}>
            Now working on · step {next.position + 1}
          </Text>
          <Text variant="title">{next.title}</Text>
          {next.target ? <Text variant="bodyMedium">Move on at: {next.target}</Text> : null}
          {next.detail ? (
            <Text variant="label" muted>
              {next.detail}
            </Text>
          ) : null}
          <Text variant="caption" muted>
            {PRACTICE_NOTE}
          </Text>
          <RecordButton skillId={skill.id} />
          <Button variant="secondary" icon={Check} label="Step done, show the next" onPress={tickOff} />
          {done === 0 && total > 1 ? (
            <Button
              variant="ghost"
              icon={ListChecks}
              label="Already past step 1? Find your starting step"
              onPress={() => router.push({ pathname: '/start-test', params: { id: String(skill.id) } })}
            />
          ) : null}
        </Card>
      ) : (
        <Card>
          <View style={styles.titleRow}>
            <Medal size={20} strokeWidth={2} color={colors.mastered} />
            <Text variant="title">{allDone ? 'Every step is done' : 'No steps yet'}</Text>
          </View>
          <Text variant="label" muted>
            {allDone
              ? 'Film one more set to compare with where you started. When you can hit the standard, tick it off.'
              : 'Add the steps you want to work through on the skill page.'}
          </Text>
          <RecordButton skillId={skill.id} />
          {allDone ? <Button icon={Medal} label="Mark as mastered" onPress={master} /> : null}
        </Card>
      )}

      <Card
        title="Progress videos"
        right={
          videos.length > 0 ? (
            <Text variant="caption" muted>
              {videos.length} {videos.length === 1 ? 'video' : 'videos'}
            </Text>
          ) : undefined
        }>
        {retestGap != null ? (
          <View style={styles.retest}>
            <Text variant="bodyStrong">Time to retest</Text>
            <Text variant="label" muted>
              {videos.length === 0
                ? `It’s been ${retestGap} days without a video. Film the target of the step you’re on, so you can see how far you’ve come.`
                : `It’s been ${retestGap} days since your last video. Film the target of the step you’re on again and compare.`}
            </Text>
            <RecordButton skillId={skill.id} label="Record a retest" />
          </View>
        ) : null}
        {videos.length === 0 ? (
          <Text variant="label" muted>
            Film where you are now. Every two weeks, film the same drill again and compare.
          </Text>
        ) : (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.strip}>
            {videos.slice(0, 8).map((v) => (
              <View key={v.id} style={styles.stripItem}>
                <VideoThumb
                  thumbPath={v.thumbPath}
                  durationMs={v.durationMs}
                  onPress={() => router.push({ pathname: '/videos/[id]', params: { id: String(v.id) } })}
                  accessibilityLabel={`Video from ${formatShortDate(new Date(v.recordedAt), true)}`}
                />
                <Text variant="caption" muted numberOfLines={1}>
                  {ago(v.recordedAt)}
                </Text>
              </View>
            ))}
          </ScrollView>
        )}
        {pair ? (
          <Button
            variant="secondary"
            icon={ArrowLeftRight}
            label="Compare first and latest"
            onPress={() =>
              router.push({
                pathname: '/compare',
                params: { skillId: String(skill.id), a: String(pair.before.id), b: String(pair.after.id) },
              })
            }
          />
        ) : null}
      </Card>

      <View style={styles.actions}>
        <Button
          variant="secondary"
          label="All steps and guides"
          onPress={() => router.push({ pathname: '/skills/[id]', params: { id: String(skill.id) } })}
        />
        {!allDone && total > 0 ? <Button variant="ghost" label="Mark as mastered" onPress={master} /> : null}
      </View>
    </>
  );
}

function NoFocus({ next, masteredCount }: { next: SkillWithProgress[]; masteredCount: number }) {
  const { colors } = useTheme();
  const { focusOn } = useSkillActions();
  const suggestions = next.slice(0, 4);
  return (
    <>
      <Card>
        <View style={styles.titleRow}>
          <Crosshair size={20} strokeWidth={2} color={colors.focus} />
          <Text variant="title">One skill at a time</Text>
        </View>
        <Text variant="label" muted>
          Pick one skill to focus on. Work through its steps, film your progress, and tick it off when you’ve got it. The
          rest wait in Up next.
          {masteredCount > 0 ? ` You’ve mastered ${masteredCount} so far.` : ''}
        </Text>
      </Card>
      {suggestions.length > 0 ? (
        <Card title="Up next">
          {suggestions.map((s) => (
            <View key={s.id} style={styles.suggestion}>
              <View style={styles.suggestionText}>
                <Text variant="bodyStrong">{s.name}</Text>
                <Text variant="caption" muted>
                  {CATEGORY_LABELS[s.category]} · {s.progress.total} steps
                  {s.progress.done > 0 ? ` · ${s.progress.done} done` : ''}
                </Text>
              </View>
              <Button
                variant="secondary"
                label="Focus"
                accessibilityLabel={`Focus on ${s.name}`}
                onPress={() => focusOn(s)}
              />
            </View>
          ))}
        </Card>
      ) : null}
      <Button variant="secondary" label="See all skills" onPress={() => router.push('/skills')} />
    </>
  );
}

const styles = StyleSheet.create({
  gaugeRow: { flexDirection: 'row', alignItems: 'center', gap: space[4] },
  gaugeText: { flex: 1, gap: space[1] },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: space[2] },
  strip: { gap: space[2] },
  stripItem: { width: 92, gap: space[1] },
  actions: { gap: space[2] },
  retest: { gap: space[1] },
  suggestion: { flexDirection: 'row', alignItems: 'center', gap: space[3] },
  suggestionText: { flex: 1, gap: 2 },
});
