import React from 'react';
import {
  ImageBackground,
  Pressable,
  ScrollView,
  StyleProp,
  Text,
  View,
  ViewStyle,
  StyleSheet,
  Modal,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import LinearGradient from './Gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import { colors, styles as s } from '../theme';
import { images } from '../data/images';
import { Icon, IconName } from './Icon';
import { Navigation } from '../navigation/types';
import { useLayout } from '../hooks/useLayout';
import { useMotion } from '../hooks/useMotion';
import { Reveal, AromaGlow } from './Motion';
export function Screen({
  children,
  footer,
}: {
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  const { insets, padding, contentWidth } = useLayout();
  const focused = useIsFocused();
  return (
    <ImageBackground
      source={images['flavour-house-background']}
      style={s.screen}
    >
      <AromaGlow active={focused} />
      <View style={{ height: insets.top }} />
      <ScrollView
        contentContainerStyle={[
          {
            paddingLeft: insets.left,
            paddingRight: insets.right,
            paddingBottom: footer ? 24 : Math.max(110, insets.bottom + 90),
          },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Reveal
          active={focused}
          style={[s.content, { padding, maxWidth: contentWidth }]}
        >
          {children}
        </Reveal>
      </ScrollView>
      {footer && (
        <View
          style={[
            s.footer,
            {
              paddingBottom: Math.max(16, insets.bottom),
              paddingLeft: insets.left + padding,
              paddingRight: insets.right + padding,
            },
          ]}
        >
          <View
            style={{
              width: '100%',
              maxWidth: contentWidth - padding * 2,
              alignSelf: 'center',
            }}
          >
            {footer}
          </View>
        </View>
      )}
    </ImageBackground>
  );
}
export function Card({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <LinearGradient colors={['#1b1d25', '#0d0f17']} style={[s.card, style]}>
      {children}
    </LinearGradient>
  );
}
export function Button({
  title,
  onPress,
  secondary = false,
  disabled = false,
  icon,
}: {
  title: string;
  onPress: () => void;
  secondary?: boolean;
  disabled?: boolean;
  icon?: IconName;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => ({
        opacity: disabled ? 0.4 : pressed ? 0.75 : 1,
        flexShrink: 0,
      })}
    >
      <LinearGradient
        colors={secondary ? ['#242836', '#171b28'] : ['#5189ff', '#2451e9']}
        style={[
          u.button,
          !secondary && u.glow,
          icon === 'arrow' && { justifyContent: 'space-between' },
        ]}
      >
        {icon && icon !== 'arrow' && (
          <Icon name={icon} color="#fff" size={19} />
        )}
        <Text style={u.buttonText}>{title}</Text>
        {icon === 'arrow' && <Icon name="arrow" color="#fff" size={21} />}
      </LinearGradient>
    </Pressable>
  );
}
export function IconButton({
  name,
  onPress,
  label,
  active = false,
}: {
  name: IconName;
  onPress: () => void;
  label: string;
  active?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={u.iconButton}
    >
      <Icon
        name={name}
        color={active ? colors.pink : colors.text}
        filled={active && name === 'heart'}
      />
    </Pressable>
  );
}
export function Header({
  title,
  eyebrow,
  action,
}: {
  title: string;
  eyebrow?: string;
  action?: React.ReactNode;
}) {
  return (
    <View style={s.between}>
      <View style={s.grow}>
        {eyebrow && (
          <Text style={[s.label, { marginBottom: 4 }]}>
            {eyebrow.toUpperCase()}
          </Text>
        )}
        <Text style={s.title}>{title}</Text>
      </View>
      {action}
    </View>
  );
}
export function BackHeader({ label }: { label: string }) {
  const nav = useNavigation<Navigation>();
  return (
    <View style={s.between}>
      <IconButton name="back" label="Go back" onPress={() => nav.goBack()} />
      <Text style={[s.pill, { color: colors.text, fontSize: 12 }]}>
        {label}
      </Text>
      <View style={{ width: 44 }} />
    </View>
  );
}
export function Segments({
  items,
  value,
  onChange,
}: {
  items: string[];
  value: number;
  onChange: (n: number) => void;
}) {
  return (
    <View style={u.segments}>
      {items.map((item, i) => (
        <Pressable
          accessibilityRole="tab"
          accessibilityState={{ selected: value === i }}
          key={item}
          onPress={() => onChange(i)}
          style={s.grow}
        >
          <LinearGradient
            colors={
              value === i
                ? ['#5289ff', '#2554e9']
                : ['transparent', 'transparent']
            }
            style={[u.segment, value === i && u.glow]}
          >
            <Text
              style={{
                color: value === i ? colors.text : colors.muted,
                fontWeight: '700',
                fontSize: 13,
                textAlign: 'center',
              }}
            >
              {item}
            </Text>
          </LinearGradient>
        </Pressable>
      ))}
    </View>
  );
}
export function Chips({
  items,
  value,
  onChange,
}: {
  items: string[];
  value: string;
  onChange: (n: string) => void;
}) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ gap: 8 }}
    >
      {items.map(item => (
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ selected: value === item }}
          key={item}
          onPress={() => onChange(item)}
          style={[u.chip, value === item && { backgroundColor: colors.text }]}
        >
          <Text
            style={{
              color: value === item ? colors.background : '#bfc3d1',
              fontSize: 13,
              fontWeight: '600',
            }}
          >
            {item}
          </Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}
export function Badge({
  text,
  color = colors.blue,
}: {
  text: string;
  color?: string;
}) {
  return (
    <View style={[s.pill, { backgroundColor: color, alignSelf: 'flex-start' }]}>
      <Text
        style={{
          fontSize: 10,
          fontWeight: '800',
          letterSpacing: 1,
          color: '#fff',
        }}
      >
        {text.toUpperCase()}
      </Text>
    </View>
  );
}
export function Stat({ label, value }: { label: string; value: string }) {
  const { compact } = useLayout();
  return (
    <Card
      style={{ flex: compact ? 0 : 1, padding: 12, borderRadius: 18, gap: 4 }}
    >
      <Text style={s.muted}>{label}</Text>
      <Text style={[s.h3, { fontSize: 15 }]}>{value}</Text>
    </Card>
  );
}
export function Rows({ rows }: { rows: [string, string][] }) {
  return (
    <Card>
      {rows.map(([key, value], i) => (
        <View
          key={key}
          style={[
            s.between,
            i > 0 && {
              borderTopWidth: 1,
              borderColor: colors.border,
              paddingTop: 12,
            },
          ]}
        >
          <Text style={[s.body, { flex: 1 }]}>{key}</Text>
          <Text style={[s.h3, { fontSize: 13, textAlign: 'right', flex: 1.5 }]}>
            {value}
          </Text>
        </View>
      ))}
    </Card>
  );
}
export function Empty({
  title,
  text,
  action,
}: {
  title: string;
  text: string;
  action?: React.ReactNode;
}) {
  return (
    <View
      style={[
        s.card,
        s.center,
        { paddingVertical: 42, borderStyle: 'dashed', gap: 18 },
      ]}
    >
      <View style={u.emptyIcon}>
        <Icon name="search" color={colors.lightBlue} />
      </View>
      <Text style={s.h3}>{title}</Text>
      <Text style={[s.body, { textAlign: 'center' }]}>{text}</Text>
      {action}
    </View>
  );
}
export function Bar({
  value,
  max = 10,
  color = colors.blue,
}: {
  value: number;
  max?: number;
  color?: string;
}) {
  return (
    <View
      style={{
        height: 7,
        backgroundColor: '#ffffff12',
        borderRadius: 4,
        flex: 1,
        overflow: 'hidden',
      }}
    >
      <View
        style={{
          height: 7,
          width: `${Math.min(100, Math.max(0, (value / max) * 100))}%`,
          backgroundColor: color,
          borderRadius: 4,
        }}
      />
    </View>
  );
}
export function Counter({
  value,
  onChange,
  min = 1,
  max = 99,
}: {
  value: number;
  onChange: (n: number) => void;
  min?: number;
  max?: number;
}) {
  return (
    <View style={[s.row, u.counter]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Fewer guests"
        disabled={value <= min}
        onPress={() => onChange(value - 1)}
        style={{ padding: 9, opacity: value <= min ? 0.3 : 1 }}
      >
        <Icon name="minus" size={17} />
      </Pressable>
      <Text style={s.h3}>{value}</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="More guests"
        disabled={value >= max}
        onPress={() => onChange(value + 1)}
        style={{ padding: 9, opacity: value >= max ? 0.3 : 1 }}
      >
        <Icon name="plus" size={17} />
      </Pressable>
    </View>
  );
}
export function Sheet({
  visible,
  onClose,
  children,
}: {
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const inset = useSafeAreaInsets();
  const { expanded } = useLayout();
  const motion = useMotion();
  return (
    <Modal
      visible={visible}
      transparent
      animationType={motion ? 'slide' : 'none'}
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        style={{
          flex: 1,
          backgroundColor: '#0009',
          justifyContent: 'flex-end',
        }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <Pressable
          accessibilityLabel="Close dialog"
          onPress={onClose}
          style={StyleSheet.absoluteFill}
        />
        <LinearGradient
          colors={['#1a2038', '#0b0f1d']}
          style={{
            maxHeight: '92%',
            width: '100%',
            maxWidth: expanded ? 600 : undefined,
            alignSelf: 'center',
            borderTopLeftRadius: 32,
            borderTopRightRadius: 32,
            borderWidth: 1,
            borderColor: colors.border,
            paddingBottom: Math.max(inset.bottom, 16),
          }}
        >
          <ScrollView
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{ padding: 20, gap: 16 }}
          >
            <View
              style={{
                width: 40,
                height: 5,
                backgroundColor: '#626778',
                borderRadius: 4,
                alignSelf: 'center',
              }}
            />
            {children}
          </ScrollView>
        </LinearGradient>
      </KeyboardAvoidingView>
    </Modal>
  );
}
const u = StyleSheet.create({
  button: {
    minHeight: 52,
    borderRadius: 17,
    paddingVertical: 15,
    paddingHorizontal: 18,
    flexDirection: 'row',
    gap: 9,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    flexShrink: 1,
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
  },
  glow: {
    shadowColor: '#376aff',
    shadowOpacity: 0.4,
    shadowRadius: 13,
    shadowOffset: { width: 0, height: 6 },
    elevation: 5,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: '#1b2035aa',
    justifyContent: 'center',
    alignItems: 'center',
  },
  segments: {
    flexDirection: 'row',
    padding: 4,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: '#ffffff09',
  },
  segment: {
    borderRadius: 12,
    minHeight: 38,
    justifyContent: 'center',
    paddingHorizontal: 6,
    paddingVertical: 10,
  },
  chip: {
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: 10,
    paddingHorizontal: 14,
    backgroundColor: '#ffffff0b',
  },
  emptyIcon: {
    width: 56,
    height: 56,
    borderRadius: 30,
    backgroundColor: '#1b2948',
    alignItems: 'center',
    justifyContent: 'center',
  },
  counter: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 15,
    backgroundColor: '#ffffff09',
    justifyContent: 'space-between',
  },
});
