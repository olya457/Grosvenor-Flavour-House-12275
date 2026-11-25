import { Reveal, AromaGlow } from '../components/Motion';
import React, { useEffect, useRef, useState } from 'react';
import {
  Image,
  ImageBackground,
  Pressable,
  ScrollView,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { WebView } from 'react-native-webview';
import LinearGradient from '../components/Gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { images } from '../data/images';
import { colors, styles as s } from '../theme';
import { Button } from '../components/ui';
import { useApp } from '../store/AppStore';
const animation = `<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>html,body{margin:0;background:transparent;overflow:hidden}body{display:flex;align-items:center;justify-content:center;height:48px}.track{width:120px;height:3px;background:#ffffff20;border-radius:9px;overflow:hidden}.fill{height:100%;background:#fff;animation:load 4s linear forwards}@keyframes load{from{width:0;opacity:.2}to{width:100%;opacity:1}}@media(prefers-reduced-motion:reduce){.fill{animation:none;width:100%}}</style></head><body><div class="track"><div class="fill"></div></div><script>setTimeout(()=>window.ReactNativeWebView.postMessage('finished'),4000)</script></body></html>`;
export function Loader({ onFinish }: { onFinish: () => void }) {
  const finished = useRef(false);
  const done = () => {
    if (!finished.current) {
      finished.current = true;
      onFinish();
    }
  };
  useEffect(() => {
    const timer = setTimeout(done, 4000);
    return () => clearTimeout(timer);
  });
  return (
    <ImageBackground
      source={images['flavour-house-entrance']}
      style={[s.screen, s.center]}
    >
      <View
        style={{ position: 'absolute', inset: 0, backgroundColor: '#05081750' }}
      />
      <View style={{ alignItems: 'center', width: '100%', padding: 20 }}>
        <Image
          source={images['flavour-house-logo']}
          style={{ width: 150, height: 156, resizeMode: 'contain' }}
        />
        <Text
          style={[
            s.title,
            { fontSize: 36, textAlign: 'center', marginTop: 18 },
          ]}
        >
          Grosvenor Casino
        </Text>
        <Text
          style={[
            s.label,
            { color: '#c3c4d1', letterSpacing: 5, marginTop: 8 },
          ]}
        >
          Flavour House
        </Text>
        <View style={{ height: 48, width: 160, marginTop: 24 }}>
          <WebView
            originWhitelist={['*']}
            source={{ html: animation }}
            style={{ backgroundColor: 'transparent' }}
            scrollEnabled={false}
            onMessage={done}
            javaScriptEnabled
          />
        </View>
      </View>
    </ImageBackground>
  );
}
const slides = [
  {
    image: 'flavour-house-entrance',
    title: 'Discover\nexceptional\ntastings.',
    body: 'Guided sessions, cellar masterclasses and gastronomic evenings — hosted every week at the Flavour House.',
  },
  {
    image: 'flavour-house-onboarding-pairings',
    title: 'Explore beers &\nperfect pairings.',
    body: 'Browse a curated collection with full flavour profiles, and the small plates chosen to bring out the best in every glass.',
  },
  {
    image: 'flavour-house-onboarding-tasting',
    title: 'Compare, learn &\nexplore.',
    body: 'Put beers side by side, master professional tasting techniques and find everything you need before your visit.',
  },
];
export function Onboarding() {
  const [page, setPage] = useState(0);
  const [busy, setBusy] = useState(false);
  const { finishOnboarding } = useApp();
  const inset = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const slide = slides[page];
  const finish = async () => {
    setBusy(true);
    try {
      await finishOnboarding();
    } catch {
    } finally {
      setBusy(false);
    }
  };
  return (
    <ImageBackground source={images[slide.image]} style={s.screen}>
      <AromaGlow />
      <LinearGradient
        colors={['transparent', '#06080f00', '#06080f']}
        style={{ position: 'absolute', inset: 0 }}
      />
      {page > 0 && (
        <LinearGradient
          colors={['#080b17', '#080b17', '#080b1700']}
          locations={[0, 0.55, 1]}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 180,
          }}
        />
      )}
      <Pressable
        onPress={finish}
        accessibilityRole="button"
        style={{
          position: 'absolute',
          top: inset.top + 14,
          right: inset.right + 20,
          padding: 10,
          zIndex: 2,
          backgroundColor: '#0a0d16',
          borderRadius: 18,
        }}
      >
        <Text style={s.body}>Skip</Text>
      </Pressable>
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: 'flex-end',
          padding: 24,
          paddingLeft: Math.max(24, inset.left + 12),
          paddingRight: Math.max(24, inset.right + 12),
          paddingTop: inset.top + 70,
          paddingBottom: Math.max(inset.bottom, 24) + 18,
          width: '100%',
          maxWidth: 620,
          alignSelf: 'center',
        }}
      >
        <View style={{ minHeight: Math.max(40, height - 570) }} />
        <Reveal identity={page}>
          <View style={[s.row, { gap: 5, marginBottom: 20 }]}>
            {slides.map((_, i) => (
              <Pressable
                key={i}
                onPress={() => setPage(i)}
                accessibilityLabel={`Page ${i + 1}`}
                style={{
                  height: 8,
                  width: i === page ? 28 : 8,
                  borderRadius: 5,
                  backgroundColor: i === page ? colors.blue : '#ffffff55',
                }}
              />
            ))}
          </View>
          <Text
            style={[
              s.title,
              {
                fontSize: height < 700 ? 32 : 39,
                lineHeight: height < 700 ? 35 : 41,
              },
            ]}
          >
            {slide.title}
          </Text>
          <Text
            style={[s.body, { marginTop: 16, marginBottom: 24, fontSize: 15 }]}
          >
            {slide.body}
          </Text>
          <Button
            title={page === 2 ? 'GET STARTED' : 'NEXT'}
            icon="arrow"
            disabled={busy}
            onPress={() => (page === 2 ? finish() : setPage(page + 1))}
          />
        </Reveal>
      </ScrollView>
    </ImageBackground>
  );
}
