import { Stack, router, useLocalSearchParams } from 'expo-router';
import { ArrowLeftRight, Crosshair, ListChecks, Medal, Plus, Trash2 } from 'lucide-react-native';
import { useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';

import { GuideList, type GuideLink } from '@/components/GuideList';
import { RecordButton } from '@/components/RecordButton';
import { StepList } from '@/components/StepList';
import { VideoThumb } from '@/components/VideoThumb';
import { Badge, Button, Card, Screen, Text, TextField } from '@/components/ui';
import { SkillPath } from '@/components/SkillPath';
import { WatchFor } from '@/components/WatchFor';
import { addLink, addStep, deleteLink, deleteSkill, moveToTop, moveToUpNext } from '@/db/skills';
import { useLinks, useSkill, useSteps, useVideos } from '@/hooks/data';
import { useSkillActions } from '@/hooks/skillActions';
import { CATEGORY_LABELS } from '@/lib/catalog';
import { coachingFor } from '@/lib/coaching';
import { formatShortDate } from '@/lib/dates';
import { ago, defaultComparePair, isWebUrl, leadsTo, stepProgress } from '@/lib/skills';
import { space } from '@/theme/tokens';

/** One skill: status and actions, the step checklist, guides and its video timeline. */
export default function SkillScreen() {
  const { id: idParam } = useLocalSearchParams<{ id: string }>();
  const id = Number(idParam);
  const { skill, loaded } = useSkill(id);
  const steps = useSteps(id);
  const links = useLinks(id);
  const videos = useVideos(id);
  const { skills: allSkills, focusOn, master: masterSkill } = useSkillActions();
  const [newStep, setNewStep] = useState('');
  const [linkTitle, setLinkTitle] = useState('');
  const [linkUrl, setLinkUrl] = useState('');
  const [linkError, setLinkError] = useState<string | null>(null);

  if (!skill) {
    return loaded ? (
      <Screen title="Skill not found">
        <Button label="Back" onPress={() => router.back()} />
      </Screen>
    ) : null;
  }

  const progress = stepProgress(steps);
  const inFocus = skill.status === 'focus';
  const mastered = skill.status === 'mastered';
  const pair = defaultComparePair(videos);

  const focusOnThis = () => focusOn(skill);
  const master = () => masterSkill(skill);
  const buildsOn = (coachingFor(skill.slug)?.buildsOn ?? [])
    .map((slug) => allSkills.find((s) => s.slug === slug))
    .filter((s): s is (typeof allSkills)[number] => !!s);
  const leads = leadsTo(skill.slug, allSkills);

  const remove = () =>
    Alert.alert(`Delete ${skill.name}?`, 'Its steps, guides and videos are deleted from this phone. This can’t be undone.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await deleteSkill(skill.id);
          router.back();
        },
      },
    ]);

  const saveStep = async () => {
    if (!newStep.trim()) return;
    await addStep(skill.id, newStep);
    setNewStep('');
  };

  const saveLink = async () => {
    if (!isWebUrl(linkUrl)) {
      setLinkError('Paste a full web link starting with https://');
      return;
    }
    await addLink(skill.id, linkTitle.trim() || new URL(linkUrl.trim()).hostname, linkUrl);
    setLinkTitle('');
    setLinkUrl('');
    setLinkError(null);
  };

  const removeLink = (l: GuideLink) =>
    l.id != null &&
    Alert.alert('Remove this guide?', l.title, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Remove', style: 'destructive', onPress: () => void deleteLink(l.id!) },
    ]);

  return (
    <>
      <Stack.Screen options={{ title: '' }} />
      <Screen title={skill.name} eyebrow={CATEGORY_LABELS[skill.category]} edges={[]}>
        <Card>
          <View style={styles.badges}>
            {inFocus ? <Badge label="In focus" tone="focus" dot /> : null}
            {mastered ? (
              <Badge
                label={skill.masteredAt ? `Mastered ${formatShortDate(new Date(skill.masteredAt), true)}` : 'Mastered'}
                tone="mastered"
                dot
              />
            ) : null}
            {skill.status === 'next' ? <Badge label="Up next" /> : null}
            <Badge label={`${progress.done} of ${progress.total} steps`} />
          </View>
          {skill.summary ? <Text variant="body">{skill.summary}</Text> : null}
          {skill.standard ? (
            <View style={styles.standard}>
              <Text variant="label" muted>
                Mastered when
              </Text>
              <Text variant="bodyMedium">{skill.standard}</Text>
            </View>
          ) : null}
          {skill.status === 'next' ? (
            <>
              <Button icon={Crosshair} label="Focus on this" onPress={focusOnThis} />
              <Button variant="ghost" label="Move to the top of Up next" onPress={() => void moveToTop(skill.id)} />
            </>
          ) : null}
          {inFocus ? (
            <>
              <RecordButton skillId={skill.id} />
              <Button variant="secondary" icon={Medal} label="Mark as mastered" onPress={master} />
              <Button variant="ghost" label="Stop focusing (back to Up next)" onPress={() => void moveToUpNext(skill.id)} />
            </>
          ) : null}
          {mastered ? (
            <>
              <RecordButton skillId={skill.id} label="Record a set" />
              <Button variant="ghost" label="Work on it again" onPress={focusOnThis} />
            </>
          ) : null}
        </Card>

        <SkillPath buildsOn={buildsOn} leadsTo={leads} />

        <Card title="Steps">
          {steps.length === 0 ? (
            <Text variant="label" muted>
              No steps yet. Add the drills you’ll work through, easiest first.
            </Text>
          ) : (
            <StepList steps={steps} inFocus={inFocus} slug={skill.slug} skillName={skill.name} />
          )}
          {steps.length > 0 && !mastered ? (
            <Button
              variant="secondary"
              icon={ListChecks}
              label={progress.done === 0 ? 'Find your starting step' : 'Retake the starting test'}
              onPress={() => router.push({ pathname: '/start-test', params: { id: String(skill.id) } })}
            />
          ) : null}
          <View style={styles.addRow}>
            <View style={styles.flex}>
              <TextField
                placeholder="Add a step"
                value={newStep}
                onChangeText={setNewStep}
                onSubmitEditing={saveStep}
                returnKeyType="done"
                accessibilityLabel="New step"
              />
            </View>
            <Button icon={Plus} accessibilityLabel="Add step" onPress={saveStep} disabled={!newStep.trim()} />
          </View>
          <Text variant="caption" muted>
            Tap a number to tick a step off. Tap a step to see how to do it. Long-press to delete it.
          </Text>
        </Card>

        <WatchFor slug={skill.slug} intro="Common faults to look for when you film yourself." />

        <Card title="Guides">
          {links.length === 0 ? (
            <Text variant="label" muted>
              No guides yet. Paste a link to a video or article you like.
            </Text>
          ) : (
            <GuideList links={links} onLongPress={removeLink} />
          )}
          <TextField placeholder="Title (optional)" value={linkTitle} onChangeText={setLinkTitle} accessibilityLabel="Guide title" />
          <TextField
            placeholder="https://"
            value={linkUrl}
            onChangeText={(t) => {
              setLinkUrl(t);
              setLinkError(null);
            }}
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType="url"
            error={linkError}
            accessibilityLabel="Guide link"
          />
          <Button variant="secondary" label="Add guide" onPress={saveLink} disabled={!linkUrl.trim()} />
        </Card>

        <Card
          title="Videos"
          right={
            <Text variant="caption" muted>
              {videos.length}
            </Text>
          }>
          {videos.length === 0 ? (
            <Text variant="label" muted>
              No videos of this skill yet.
            </Text>
          ) : (
            <View style={styles.grid}>
              {videos.map((v) => (
                <View key={v.id} style={styles.cell}>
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
            </View>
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

        {!skill.slug ? (
          <Button variant="ghost" icon={Trash2} label="Delete this skill" onPress={remove} />
        ) : (
          <Text variant="caption" muted>
            Built-in skill. Steps and guides are from the coaching guides above; add your own any time.
          </Text>
        )}
      </Screen>
    </>
  );
}

const styles = StyleSheet.create({
  badges: { flexDirection: 'row', flexWrap: 'wrap', gap: space[2] },
  standard: { gap: 2 },
  addRow: { flexDirection: 'row', alignItems: 'flex-start', gap: space[2] },
  flex: { flex: 1 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: space[2] },
  cell: { width: '31.5%', gap: 2 },
});
