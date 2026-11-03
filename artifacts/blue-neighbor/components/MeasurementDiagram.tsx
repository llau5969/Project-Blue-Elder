import React from 'react';
import { View } from 'react-native';
import Svg, { Circle, Ellipse, G, Line, Path, Polygon, Rect } from 'react-native-svg';
import { useColors } from '@/hooks/useColors';
import type { DiagramKind } from '@/lib/measurementGuideCopy';

/** Text-free schematic diagrams. All words live outside the SVG as localized captions. */
export default function MeasurementDiagram({ kind, label, testID }: { kind: DiagramKind; label: string; testID?: string }) {
  const c = useColors();
  const ink = c.deep, blue = c.primary, soft = c.accent, pale = c.secondary, red = c.destructive;
  const sw = 4;
  const Check = ({ x, y }: { x: number; y: number }) => (
    <G><Circle cx={x} cy={y} r={14} fill={c.provider} /><Path d={`M${x - 7} ${y} l5 6 l10 -12`} stroke={c.providerForeground} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" /></G>
  );
  const Cross = ({ x, y, r = 14 }: { x: number; y: number; r?: number }) => (
    <G><Circle cx={x} cy={y} r={r} fill={red} /><Path d={`M${x - r / 2.3} ${y - r / 2.3} L${x + r / 2.3} ${y + r / 2.3} M${x + r / 2.3} ${y - r / 2.3} L${x - r / 2.3} ${y + r / 2.3}`} stroke={c.destructiveForeground} strokeWidth={4} strokeLinecap="round" /></G>
  );
  const Slash = ({ x, y, r = 24 }: { x: number; y: number; r?: number }) => (
    <G><Circle cx={x} cy={y} r={r} stroke={red} strokeWidth={sw} fill="none" /><Line x1={x - r * 0.7} y1={y - r * 0.7} x2={x + r * 0.7} y2={y + r * 0.7} stroke={red} strokeWidth={sw} /></G>
  );
  const Arrow = ({ d, color = blue }: { d: string; color?: string }) => (
    <Path d={d} stroke={color} strokeWidth={sw} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  );
  const Clock = ({ x, y, r = 22 }: { x: number; y: number; r?: number }) => (
    <G><Circle cx={x} cy={y} r={r} fill={c.card} stroke={ink} strokeWidth={sw} /><Line x1={x} y1={y} x2={x} y2={y - r * 0.65} stroke={ink} strokeWidth={sw} strokeLinecap="round" /><Line x1={x} y1={y} x2={x + r * 0.5} y2={y} stroke={ink} strokeWidth={sw} strokeLinecap="round" /></G>
  );
  const Monitor = ({ x, y }: { x: number; y: number }) => (
    <G><Rect x={x} y={y} width={70} height={56} rx={10} fill={c.card} stroke={ink} strokeWidth={sw} /><Rect x={x + 10} y={y + 9} width={50} height={20} rx={4} fill={pale} stroke={blue} strokeWidth={2.5} /><Circle cx={x + 35} cy={y + 42} r={7} fill={blue} /></G>
  );
  const Meter = ({ x, y }: { x: number; y: number }) => (
    <G><Rect x={x} y={y} width={60} height={86} rx={12} fill={c.card} stroke={ink} strokeWidth={sw} /><Rect x={x + 9} y={y + 10} width={42} height={30} rx={4} fill={pale} stroke={blue} strokeWidth={2.5} /><Circle cx={x + 30} cy={y + 62} r={7} fill={blue} /></G>
  );

  let body: React.ReactNode = null;
  switch (kind) {
    case 'bpDevice':
      body = (<G>
        {/* upper arm with cuff, monitor */}
        <Path d="M30 40 L30 150 Q30 165 45 165 L60 165" stroke={ink} strokeWidth={34} strokeLinecap="round" fill="none" opacity={0.15} />
        <Path d="M30 40 L30 150 Q30 165 45 165 L80 165" stroke={ink} strokeWidth={sw} fill="none" />
        <Rect x={12} y={60} width={36} height={58} rx={8} fill={blue} />
        <Path d="M48 88 Q90 88 110 70" stroke={ink} strokeWidth={3} fill="none" />
        <Monitor x={105} y={40} />
        <Check x={60} y={40} />
        {/* wrist cuff crossed */}
        <Path d="M215 150 L300 150" stroke={ink} strokeWidth={22} strokeLinecap="round" opacity={0.15} />
        <Rect x={262} y={136} width={22} height={28} rx={5} fill={soft} stroke={ink} strokeWidth={3} />
        <Cross x={273} y={110} />
      </G>);
      break;
    case 'bpPrep':
      body = (<G>
        <Clock x={52} y={60} r={34} />
        <Path d="M52 26 A34 34 0 0 1 52 94" stroke={blue} strokeWidth={8} fill="none" />
        {/* cigarette */}
        <Rect x={110} y={44} width={54} height={10} rx={3} fill={c.card} stroke={ink} strokeWidth={3} /><Rect x={154} y={44} width={10} height={10} fill={red} />
        <Cross x={176} y={36} r={11} />
        {/* cup */}
        <Path d="M200 36 L206 76 L232 76 L238 36 Z" fill={c.card} stroke={ink} strokeWidth={sw} /><Path d="M238 46 Q252 50 236 64" stroke={ink} strokeWidth={3} fill="none" />
        <Cross x={258} y={32} r={11} />
        {/* shoe */}
        <Path d="M110 150 L110 124 L132 124 L140 138 L178 144 Q184 152 176 156 L110 156 Z" fill={c.card} stroke={ink} strokeWidth={sw} strokeLinejoin="round" />
        <Cross x={190} y={124} r={11} />
        {/* toilet door */}
        <Rect x={222} y={104} width={50} height={78} rx={4} fill={pale} stroke={ink} strokeWidth={sw} /><Circle cx={262} cy={146} r={4} fill={ink} />
        <Circle cx={247} cy={124} r={6} fill={blue} /><Path d="M240 150 L247 132 L254 150 Z" fill={blue} />
        <Check x={288} y={104} />
      </G>);
      break;
    case 'bpPosture':
      body = (<G>
        <Line x1={10} y1={186} x2={310} y2={186} stroke={ink} strokeWidth={sw} />
        {/* chair */}
        <Line x1={58} y1={40} x2={58} y2={186} stroke={c.mutedForeground} strokeWidth={6} />
        <Line x1={58} y1={130} x2={150} y2={130} stroke={c.mutedForeground} strokeWidth={6} />
        <Line x1={145} y1={130} x2={145} y2={186} stroke={c.mutedForeground} strokeWidth={6} />
        {/* table */}
        <Line x1={170} y1={98} x2={300} y2={98} stroke={c.mutedForeground} strokeWidth={6} />
        <Line x1={285} y1={98} x2={285} y2={186} stroke={c.mutedForeground} strokeWidth={6} />
        {/* heart-level dashed line */}
        <Line x1={60} y1={82} x2={300} y2={82} stroke={blue} strokeWidth={2.5} strokeDasharray="8 6" />
        {/* person */}
        <Circle cx={82} cy={34} r={16} fill={c.card} stroke={ink} strokeWidth={sw} />
        <Line x1={74} y1={52} x2={74} y2={124} stroke={ink} strokeWidth={10} strokeLinecap="round" />
        <Path d="M76 64 L100 92" stroke={ink} strokeWidth={8} strokeLinecap="round" />
        <Rect x={81} y={66} width={20} height={24} rx={4} fill={blue} transform="rotate(-40 91 78)" />
        <Path d="M100 92 L230 92" stroke={ink} strokeWidth={8} strokeLinecap="round" />
        <Path d="M74 124 L150 124 L150 182 L178 182" stroke={ink} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        {/* heart */}
        <Path d="M82 82 c-6 -8 -16 -2 -10 6 l10 10 l10 -10 c6 -8 -4 -14 -10 -6 z" fill={red} />
        {/* support arrows */}
        <Arrow d="M30 88 L52 88 M44 80 L52 88 L44 96" />
        <Arrow d="M200 62 L200 84 M192 76 L200 84 L208 76" />
        <Check x={212} y={162} />
      </G>);
      break;
    case 'bpCuff':
      body = (<G>
        {/* bare upper arm (skin tone pale) from shoulder to elbow, forearm angled down */}
        <Path d="M10 70 L210 70 Q240 72 250 100 L292 180 L250 190 L218 128 Q210 120 200 122 L10 122 Z" fill={pale} stroke={ink} strokeWidth={sw} strokeLinejoin="round" />
        <Circle cx={18} cy={96} r={0} />
        {/* elbow crease */}
        <Path d="M214 76 Q220 96 212 118" stroke={ink} strokeWidth={3} fill="none" strokeDasharray="5 5" />
        {/* cuff on upper arm */}
        <Rect x={80} y={58} width={110} height={76} rx={12} fill={blue} />
        <Line x1={92} y1={70} x2={92} y2={122} stroke={c.primaryForeground} strokeWidth={2.5} />
        <Line x1={178} y1={70} x2={178} y2={122} stroke={c.primaryForeground} strokeWidth={2.5} />
        {/* small gap arrows */}
        <Arrow d="M190 150 L212 150 M196 144 L190 150 L196 156 M206 144 L212 150 L206 156" color={ink} />
        {/* tube */}
        <Path d="M135 58 Q135 20 200 22 L250 22" stroke={ink} strokeWidth={3} fill="none" />
        <Rect x={250} y={8} width={52} height={36} rx={8} fill={c.card} stroke={ink} strokeWidth={sw} />
        <Check x={40} y={150} />
      </G>);
      break;
    case 'bpStart':
      body = (<G>
        <Rect x={40} y={50} width={130} height={110} rx={16} fill={c.card} stroke={ink} strokeWidth={sw} />
        <Rect x={58} y={66} width={94} height={40} rx={6} fill={pale} stroke={blue} strokeWidth={3} />
        <Circle cx={105} cy={134} r={14} fill={blue} />
        {/* finger pressing */}
        <Path d="M105 120 L105 180" stroke={ink} strokeWidth={0} />
        <Path d="M96 196 L96 146 Q105 134 114 146 L114 196" fill={c.card} stroke={ink} strokeWidth={sw} />
        <Arrow d="M130 160 L118 148" />
        {/* mouth crossed */}
        <Path d="M212 56 Q230 72 248 56 Q230 88 212 56 Z" fill={c.card} stroke={ink} strokeWidth={sw} />
        <Slash x={230} y={64} r={28} />
        {/* phone crossed */}
        <Rect x={218} y={118} width={26} height={46} rx={5} fill={c.card} stroke={ink} strokeWidth={sw} />
        <Slash x={231} y={141} r={30} />
      </G>);
      break;
    case 'bpRepeat': {
      const cuff = (x: number) => (<G><Rect x={x} y={70} width={60} height={60} rx={10} fill={blue} /><Path d={`M${x + 30} 70 Q${x + 30} 50 ${x + 50} 50`} stroke={ink} strokeWidth={3} fill="none" /></G>);
      body = (<G>
        {cuff(26)}
        <Clock x={160} y={70} r={28} />
        <Arrow d="M118 130 Q160 160 202 130 M194 124 L202 130 L196 140" />
        {cuff(234)}
        <Circle cx={56} cy={160} r={10} fill={ink} /><Circle cx={256} cy={160} r={10} fill={ink} /><Circle cx={276} cy={160} r={10} fill={ink} />
      </G>);
      break;
    }
    case 'bpLog':
      body = (<G>
        <Rect x={20} y={30} width={170} height={150} rx={10} fill={c.card} stroke={ink} strokeWidth={sw} />
        <Line x1={105} y1={30} x2={105} y2={180} stroke={ink} strokeWidth={2} />
        {[50, 100, 150].map((y) => (<G key={y}>
          <Rect x={32} y={y - 10} width={30} height={16} rx={3} fill={pale} stroke={blue} strokeWidth={2.5} />
          <Rect x={32} y={y + 10} width={30} height={16} rx={3} fill={pale} stroke={blue} strokeWidth={2.5} />
          <Clock x={84} y={y + 8} r={11} />
        </G>))}
        <Arrow d="M200 105 L240 105 M232 97 L240 105 L232 113" />
        <Circle cx={278} cy={70} r={18} fill={c.card} stroke={ink} strokeWidth={sw} />
        <Path d="M248 150 Q248 96 278 96 Q308 96 308 150 Z" fill={pale} stroke={ink} strokeWidth={sw} />
        <Path d="M270 112 h16 M278 104 v16" stroke={red} strokeWidth={4} />
      </G>);
      break;
    case 'sgSupplies':
      body = (<G>
        <Line x1={10} y1={176} x2={310} y2={176} stroke={ink} strokeWidth={sw} />
        <Meter x={14} y={86} />
        <Rect x={86} y={112} width={30} height={60} rx={6} fill={c.card} stroke={ink} strokeWidth={sw} /><Rect x={84} y={100} width={34} height={14} rx={3} fill={blue} />
        <Rect x={130} y={100} width={22} height={72} rx={10} fill={soft} stroke={ink} strokeWidth={sw} /><Rect x={136} y={86} width={10} height={16} fill={blue} />
        <Rect x={166} y={146} width={34} height={12} rx={4} fill={c.card} stroke={ink} strokeWidth={3} /><Rect x={200} y={148} width={10} height={8} fill={blue} />
        <Path d="M218 172 L222 138 L252 134 L256 172 Z" fill={c.card} stroke={ink} strokeWidth={3} />
        <Rect x={262} y={104} width={46} height={70} rx={4} fill={c.destructiveSurface} stroke={red} strokeWidth={sw} /><Rect x={258} y={94} width={54} height={12} rx={3} fill={red} />
        <Path d="M275 132 l10 18 l10 -18" stroke={red} strokeWidth={3} fill="none" />
      </G>);
      break;
    case 'sgWash':
      body = (<G>
        <Path d="M60 20 L150 20 L150 46" stroke={ink} strokeWidth={10} fill="none" strokeLinecap="round" />
        {[0, 1, 2, 3].map((i) => (<Line key={i} x1={142 + i * 6} y1={56} x2={142 + i * 6} y2={84} stroke={blue} strokeWidth={3} strokeLinecap="round" />))}
        <Path d="M100 150 Q96 100 130 96 L150 96 Q160 120 150 150 Z" fill={pale} stroke={ink} strokeWidth={sw} />
        <Path d="M200 150 Q204 100 170 96 L150 96 Q140 120 150 150 Z" fill={pale} stroke={ink} strokeWidth={sw} />
        <Circle cx={118} cy={90} r={8} fill={c.card} stroke={blue} strokeWidth={3} /><Circle cx={186} cy={86} r={10} fill={c.card} stroke={blue} strokeWidth={3} /><Circle cx={170} cy={76} r={6} fill={c.card} stroke={blue} strokeWidth={3} />
        <Line x1={60} y1={170} x2={240} y2={170} stroke={ink} strokeWidth={sw} />
        <Rect x={250} y={60} width={50} height={100} rx={6} fill={soft} stroke={ink} strokeWidth={sw} />
        <Line x1={250} y1={140} x2={300} y2={140} stroke={blue} strokeWidth={3} />
        <Arrow d="M214 120 L240 120 M232 112 L240 120 L232 128" />
      </G>);
      break;
    case 'sgStrip':
      body = (<G>
        <Rect x={150} y={40} width={90} height={130} rx={16} fill={c.card} stroke={ink} strokeWidth={sw} />
        <Rect x={164} y={56} width={62} height={44} rx={5} fill={pale} stroke={blue} strokeWidth={3} />
        <Rect x={175} y={136} width={40} height={10} rx={2} fill={ink} />
        {/* strip sliding into port at top-left of meter (port at left side) */}
        <Rect x={150 - 4} y={118} width={8} height={18} fill={ink} />
        <Rect x={60} y={120} width={80} height={14} rx={2} fill={c.card} stroke={blue} strokeWidth={3} />
        <Rect x={60} y={120} width={14} height={14} fill={blue} />
        <Arrow d="M70 100 L130 100 M122 92 L130 100 L122 108" />
        {/* closed vial */}
        <Rect x={22} y={60} width={30} height={60} rx={6} fill={c.card} stroke={ink} strokeWidth={sw} transform="translate(0 50)" />
        <Rect x={20} y={100} width={34} height={14} rx={3} fill={blue} />
        <Check x={74} y={160} />
      </G>);
      break;
    case 'sgLance':
      body = (<G>
        {/* finger seen from back, pointing up */}
        <Path d="M120 196 L120 70 Q120 24 160 24 Q200 24 200 70 L200 196" fill={pale} stroke={ink} strokeWidth={sw} />
        {/* nail */}
        <Rect x={138} y={36} width={44} height={50} rx={18} fill={c.card} stroke={ink} strokeWidth={3} />
        <Cross x={160} y={62} r={12} />
        <Line x1={130} y1={120} x2={190} y2={120} stroke={ink} strokeWidth={2} opacity={0.5} />
        {/* side target */}
        <Circle cx={200} cy={74} r={8} fill={red} />
        {/* lancing device from the right touching the side */}
        <Rect x={212} y={60} width={92} height={28} rx={12} fill={blue} />
        <Rect x={204} y={68} width={10} height={12} rx={2} fill={ink} />
        <Rect x={290} y={64} width={14} height={20} rx={4} fill={ink} />
        <Arrow d="M260 116 L218 86 M224 98 L218 86 L230 86" color={ink} />
        <Check x={268} y={140} />
        {/* other fingers to rotate */}
        <Path d="M40 196 L40 110 Q40 84 64 84 Q88 84 88 110 L88 196" fill={c.card} stroke={blue} strokeWidth={3} strokeDasharray="6 5" />
        <Arrow d="M94 140 Q104 130 114 140" />
      </G>);
      break;
    case 'sgDrop':
      body = (<G>
        {/* meter lying, strip sticking out to the left */}
        <Rect x={170} y={120} width={130} height={64} rx={14} fill={c.card} stroke={ink} strokeWidth={sw} />
        <Rect x={196} y={132} width={62} height={38} rx={5} fill={pale} stroke={blue} strokeWidth={3} />
        <Rect x={92} y={144} width={80} height={14} rx={2} fill={c.card} stroke={blue} strokeWidth={3} />
        {/* sample edge highlight */}
        <Rect x={88} y={142} width={8} height={18} rx={2} fill={blue} />
        {/* finger tilted down from upper left, drop at side of tip touching strip edge */}
        <Path d="M10 30 L64 112 Q78 132 96 120 Q108 110 96 94 L44 14" fill={pale} stroke={ink} strokeWidth={sw} strokeLinejoin="round" />
        <Path d="M90 128 Q84 136 88 142 Q94 146 98 140 Q100 134 90 128 Z" fill={red} />
        <Check x={60} y={170} />
        <Cross x={278} y={104} r={12} />
        <Arrow d="M266 112 L254 124" color={red} />
      </G>);
      break;
    case 'sgRead':
      body = (<G>
        <Meter x={24} y={50} />
        <Rect x={36} y={64} width={18} height={18} rx={2} fill={c.card} stroke={ink} strokeWidth={2} />
        <Rect x={58} y={64} width={14} height={10} rx={2} fill={blue} />
        <Arrow d="M96 92 L136 92 M128 84 L136 92 L128 100" />
        <Rect x={146} y={40} width={92} height={120} rx={8} fill={c.card} stroke={ink} strokeWidth={sw} />
        {[64, 100, 136].map((y) => (<G key={y}><Rect x={156} y={y - 8} width={22} height={16} rx={2} fill={pale} stroke={blue} strokeWidth={2} /><Rect x={182} y={y - 4} width={12} height={8} fill={blue} /><Clock x={218} y={y} r={9} /></G>))}
        <Clock x={276} y={66} r={22} />
        <Ellipse cx={276} cy={140} rx={30} ry={12} fill={c.card} stroke={ink} strokeWidth={sw} />
        <Ellipse cx={276} cy={138} rx={16} ry={5} fill={soft} />
      </G>);
      break;
    case 'sgSharps':
      body = (<G>
        {/* fingertip with tissue */}
        <Path d="M30 196 L30 110 Q30 80 56 80 Q82 80 82 110 L82 196" fill={pale} stroke={ink} strokeWidth={sw} />
        <Path d="M20 96 L70 70 L96 100 L46 122 Z" fill={c.card} stroke={blue} strokeWidth={3} />
        {/* lancet into sharps */}
        <Rect x={120} y={40} width={34} height={12} rx={4} fill={c.card} stroke={ink} strokeWidth={3} />
        <Arrow d="M160 50 Q200 40 196 90 M188 82 L196 92 L204 82" />
        <Rect x={168} y={106} width={60} height={80} rx={6} fill={c.destructiveSurface} stroke={red} strokeWidth={sw} />
        <Polygon points="164,96 232,96 226,108 170,108" fill={red} />
        <Path d="M186 136 l12 22 l12 -22" stroke={red} strokeWidth={3} fill="none" />
        <Check x={240} y={70} />
        {/* plain trash crossed */}
        <Path d="M256 130 L262 186 L298 186 L304 130 Z" fill={c.card} stroke={ink} strokeWidth={sw} />
        <Line x1={252} y1={124} x2={308} y2={124} stroke={ink} strokeWidth={sw} />
        <Cross x={280} y={156} r={12} />
      </G>);
      break;
  }

  return (
    <View testID={testID} accessible accessibilityRole="image" accessibilityLabel={label}
      style={{ backgroundColor: c.background, borderRadius: 18, borderWidth: 1.5, borderColor: c.border, padding: 8 }}>
      <Svg width="100%" height={undefined} viewBox="0 0 320 200" style={{ aspectRatio: 1.6 }}>{body}</Svg>
    </View>
  );
}
