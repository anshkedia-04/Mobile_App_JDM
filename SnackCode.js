import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity, FlatList, StatusBar, TextInput, KeyboardAvoidingView, Platform, ImageBackground, Modal, Dimensions } from 'react-native';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { BlurView } from 'expo-blur';

const { width } = Dimensions.get('window');

// --- DARK GLOSSY DESIGN SYSTEM ---
const theme = {
  colors: {
    primary: '#D1D1D6',        // Light Silver Accent
    accent: '#FFFFFF',         // White Highlighting
    text: '#FFFFFF',           // Bright White Text
    textSecondary: '#A0A0A0',  // Silver Gray Text for contrast on glass
    textMuted: '#707070',      // Muted Gray
    glassBg: 'rgba(0, 0, 0, 0.6)',      // Darker, heavier glass base
    glassBorder: 'rgba(255, 255, 255, 0.25)', // Sharper reflections
  },
  typography: {
    header: { fontSize: 28, fontWeight: '900', letterSpacing: 3, textTransform: 'uppercase' },
    subHeader: { fontSize: 14, fontWeight: '600', letterSpacing: 4, textTransform: 'uppercase', color: '#D1D1D6' },
    body: { fontSize: 15, lineHeight: 24, letterSpacing: 0.5, color: '#D1D1D6' },
    price: { fontSize: 18, fontWeight: '800', letterSpacing: 1, color: '#FFFFFF' },
  }
};

const BG_IMAGE = 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=1200&q=80&sat=-100'; // Pure Black Glossy Fluid

const DUMMY_LONG_DESC = "This signature service represents the absolute pinnacle of automotive modification. We begin with a comprehensive teardown and 3D scanning of your vehicle's factory panels to ensure millimeter-perfect fitment. Our master engineers utilize aerospace-grade materials, subjecting every component to rigorous computational fluid dynamics (CFD) testing to verify true aerodynamic downforce and drag reduction. This isn't just a cosmetic upgrade; it's a deeply functional transformation. The installation process is meticulously handled by certified technicians in a strict, climate-controlled environment. Every single bolt is torqued precisely to factory specifications. Once installed, the entire system is treated with a specialized UV-resistant ceramic clear coat to prevent fading, yellowing, or micro-scratches over time. The final result is a dramatically aggressive stance, significantly reduced unsprung weight, and a vehicle that commands absolute attention on both the street and the racing circuit.";

const majorServices = [
  { 
    id: '1', 
    title: 'Carbon Fiber Forging', 
    price: 'P.O.A.', 
    imageUrl: 'https://images.unsplash.com/photo-1611016186353-9af58c69a533?auto=format&fit=crop&w=800&q=80',
    photos: [
      'https://images.unsplash.com/photo-1611016186353-9af58c69a533?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=800&q=80'
    ],
    detailedDescription: DUMMY_LONG_DESC
  },
  { 
    id: '2', 
    title: 'Stage 3 Tuning', 
    price: '$4,500+', 
    imageUrl: 'https://images.unsplash.com/photo-1590525287515-05e83ec2fcb4?auto=format&fit=crop&w=800&q=80',
    photos: [
      'https://images.unsplash.com/photo-1590525287515-05e83ec2fcb4?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1580274455005-eb10b0e515d9?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=800&q=80'
    ],
    detailedDescription: DUMMY_LONG_DESC
  },
  { 
    id: '3', 
    title: 'Midnight Paint', 
    price: '$8,000+', 
    imageUrl: 'https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?auto=format&fit=crop&w=800&q=80',
    photos: [
      'https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=800&q=80'
    ],
    detailedDescription: DUMMY_LONG_DESC
  },
  { 
    id: '4', 
    title: 'Air Suspension', 
    price: '$5,200+', 
    imageUrl: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=800&q=80',
    photos: [
      'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1503376712344-93339edc5c36?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=800&q=80'
    ],
    detailedDescription: DUMMY_LONG_DESC
  },
];

const categorizedServices = [
  {
    title: 'PERFORMANCE',
    items: [
      { id: 'c1', title: 'ECU Reflashing', desc: 'Custom fuel maps and ignition timing tailored to your specific hardware setup. Guaranteed horsepower gains.' },
      { id: 'c2', title: 'Exhaust Fabrication', desc: 'Hand-welded titanium and stainless steel exhaust systems. Engineered for optimal exhaust velocity and an aggressive note.' }
    ]
  },
  {
    title: 'AESTHETICS',
    items: [
      { id: 'c3', title: 'Window Tinting', desc: 'Premium ceramic tint films that reject 99% of UV rays and significantly reduce cabin heat. Available in various legal shades.' },
      { id: 'c4', title: 'Ceramic Coating', desc: 'Multi-layer 9H ceramic coating application. Protects your paint from micro-scratches and provides extreme hydrophobic properties.' }
    ]
  },
  {
    title: 'INTERIOR',
    items: [
      { id: 'c5', title: 'Custom Upholstery', desc: 'Full interior re-trimming using authentic Alcantara and premium Nappa leather. Precision contrast stitching available.' },
      { id: 'c6', title: 'Starlight Headliner', desc: 'Hundreds of fiber-optic lights meticulously installed into your headliner to replicate a starry night sky. Fully customizable.' }
    ]
  }
];

const vaultBuilds = [
  {
    id: 'v1',
    title: 'PROJECT NEMESIS',
    car: 'Nissan GT-R R35',
    tag: 'STAGE 3 / 1100WHP',
    hero: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=800&q=80',
    photos: [
      'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=800&q=80'
    ],
    specs: [
      '3.8L VR38DETT Built Block',
      'Twin Garrett G-Series Turbos',
      'Sheptrac Stage 3 Transmission',
      'Full Carbon Fiber Aero Kit'
    ],
    desc: 'Built for absolute straight-line dominance. Project Nemesis was a ground-up engine and transmission rebuild designed to handle well over 1000 horsepower reliably.'
  },
  {
    id: 'v2',
    title: 'MIDNIGHT RUNNER',
    car: 'Porsche 911 GT3 RS',
    tag: 'TRACK PREP',
    hero: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=800&q=80',
    photos: [
      'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80'
    ],
    specs: [
      'Dundon Motorsports Exhaust',
      'Manthey Racing Suspension',
      'Titanium Roll Cage',
      'Magnesium Wheels'
    ],
    desc: 'Optimized for the Nürburgring. We shaved 40 lbs of unsprung weight and vastly improved aerodynamic downforce without compromising the GT3 RS\'s natural balance.'
  },
  {
    id: 'v3',
    title: 'THE GHOST',
    car: 'Rolls Royce Wraith',
    tag: 'VIP LUXURY',
    hero: 'https://images.unsplash.com/photo-1550508514-6330032e5bd0?auto=format&fit=crop&w=800&q=80',
    photos: [
      'https://images.unsplash.com/photo-1550508514-6330032e5bd0?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1503376712344-93339edc5c36?auto=format&fit=crop&w=800&q=80'
    ],
    specs: [
      'Custom Vantablack Wrap',
      'Novitec Lowering Module',
      '24" Forged Monoblock Wheels',
      'Bespoke Alcantara Interior'
    ],
    desc: 'Murdered out. We took the pinnacle of British luxury and gave it a menacing, stealth-bomber aesthetic while retaining its cloud-like ride quality.'
  },
  {
    id: 'v4',
    title: 'TOKYO DRIFT',
    car: 'Mazda RX-7 FD',
    tag: 'ROTARY / WIDEBODY',
    hero: 'https://images.unsplash.com/photo-1580274455005-eb10b0e515d9?auto=format&fit=crop&w=800&q=80',
    photos: [
      'https://images.unsplash.com/photo-1580274455005-eb10b0e515d9?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=800&q=80'
    ],
    specs: [
      '20B 3-Rotor Engine Swap',
      'Rocket Bunny Widebody',
      'Custom Candy Apple Paint',
      'Air Lift Performance Suspension'
    ],
    desc: 'A pure homage to 90s JDM tuner culture, resurrected with modern aerospace tolerances. 9000 RPM redline and flames out the exhaust.'
  }
];

// --- COMPONENTS ---
const PremiumButton = ({ title, onPress }) => (
  <TouchableOpacity onPress={onPress}>
    <BlurView intensity={60} tint="dark" style={styles.btnGlass}>
      <Text style={[styles.btnText, { color: '#FFF' }]}>{title}</Text>
    </BlurView>
  </TouchableOpacity>
);

const BackgroundWrapper = ({ children }) => (
  <ImageBackground source={{ uri: BG_IMAGE }} style={styles.bgImage} blurRadius={10}>
    <View style={styles.bgOverlay} />
    {children}
  </ImageBackground>
);

// --- SCREENS ---
function HomeScreen({ navigation }) {
  return (
    <BackgroundWrapper>
      <ScrollView contentContainerStyle={{ paddingBottom: 60 }} showsVerticalScrollIndicator={false}>
        <View style={{ height: 450, position: 'relative' }}>
          <Image source={{ uri: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=1200&q=80' }} style={{ width: '100%', height: '100%' }} />
          <View style={[StyleSheet.absoluteFillObject, { backgroundColor: 'rgba(30,30,32,0.5)', justifyContent: 'flex-end', padding: 24, paddingBottom: 40 }]}>
            <Text style={theme.typography.subHeader}>EXOTIC TUNING</Text>
            <Text style={[theme.typography.header, { color: theme.colors.text, marginTop: 8, marginBottom: 16 }]}>ENGINEERED{'\n'}FOR THE TRACK.</Text>
            <View style={{ flexDirection: 'row', gap: 12 }}>
              <View style={{ flex: 1 }}><PremiumButton title="BOOK NOW" onPress={() => navigation.navigate('Booking')} /></View>
              <TouchableOpacity onPress={() => navigation.navigate('JDM AI')}>
                <BlurView intensity={40} tint="light" style={styles.iconBtn}>
                  <MaterialCommunityIcons name="robot-outline" size={24} color={theme.colors.text} />
                </BlurView>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={{ padding: 24 }}>
          <Text style={[theme.typography.header, { fontSize: 20, color: theme.colors.text, marginBottom: 12 }]}>ABOUT THE SYNDICATE</Text>
          <Text style={[theme.typography.body, { marginBottom: 16, textAlign: 'justify' }]}>
            Established in 2018, The Syndicate operates at the bleeding edge of automotive engineering. We specialize in high-end JDM imports and European exotics. Our facility is equipped with state-of-the-art dynamometers and 3D scanning technology to ensure your build isn't just cosmetic—it's weaponized.
          </Text>
          <Text style={[theme.typography.body, { textAlign: 'justify' }]}>
            We refuse basic bolt-ons. Every vehicle that enters our bays undergoes a rigorous assessment, and every modification is engineered for absolute perfection and track-proven reliability.
          </Text>
        </View>

        <View style={{ paddingHorizontal: 24, marginBottom: 30 }}>
          <BlurView intensity={20} tint="dark" style={{ padding: 20, borderRadius: 16, borderWidth: 1, borderColor: theme.colors.glassBorder }}>
            <Text style={[theme.typography.subHeader, { marginBottom: 16 }]}>OUR PHILOSOPHY</Text>
            
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
              <Ionicons name="git-commit-outline" size={20} color={theme.colors.primary} style={{ marginRight: 12 }} />
              <Text style={{ color: theme.colors.text, fontSize: 14, fontWeight: '600', letterSpacing: 1 }}>AEROSPACE PRECISION</Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
              <Ionicons name="speedometer-outline" size={20} color={theme.colors.primary} style={{ marginRight: 12 }} />
              <Text style={{ color: theme.colors.text, fontSize: 14, fontWeight: '600', letterSpacing: 1 }}>VERIFIED POWER</Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Ionicons name="diamond-outline" size={20} color={theme.colors.primary} style={{ marginRight: 12 }} />
              <Text style={{ color: theme.colors.text, fontSize: 14, fontWeight: '600', letterSpacing: 1 }}>UNCOMPROMISING AESTHETICS</Text>
            </View>
          </BlurView>
        </View>

        <View style={{ paddingLeft: 24, marginBottom: 40 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingRight: 24, marginBottom: 16 }}>
            <Text style={[theme.typography.header, { fontSize: 20, color: theme.colors.text }]}>THE ARMORY</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Services')}>
              <Text style={{ color: theme.colors.primary, fontSize: 12, fontWeight: '700', letterSpacing: 1, textTransform: 'uppercase' }}>View All</Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {majorServices.slice(0, 3).map((service) => (
              <TouchableOpacity key={service.id} style={styles.horizCardTouch} onPress={() => navigation.navigate('Services')}>
                <BlurView intensity={30} tint="dark" style={styles.glassCard}>
                  <Image source={{ uri: service.imageUrl }} style={{ width: '100%', height: 180 }} />
                  <View style={{ padding: 16 }}>
                    <Text style={{ color: theme.colors.text, fontSize: 14, fontWeight: '800', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 4 }}>{service.title}</Text>
                    <Text style={{ color: theme.colors.primary, fontSize: 12, fontWeight: '600', letterSpacing: 1 }}>{service.price}</Text>
                  </View>
                </BlurView>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={{ paddingHorizontal: 24, paddingBottom: 40 }}>
          <Text style={[theme.typography.header, { fontSize: 20, color: theme.colors.text, marginBottom: 16 }]}>HQ & CONTACT</Text>
          <BlurView intensity={20} tint="dark" style={{ padding: 20, borderRadius: 16, borderWidth: 1, borderColor: theme.colors.glassBorder }}>
            <Image source={{ uri: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=800&q=80&sat=-100' }} style={{ width: '100%', height: 120, borderRadius: 8, marginBottom: 20 }} />
            
            <View style={{ flexDirection: 'row', alignItems: 'flex-start', marginBottom: 12 }}>
              <Ionicons name="location-outline" size={18} color={theme.colors.textMuted} style={{ marginRight: 12, marginTop: 2 }} />
              <Text style={[theme.typography.body, { flex: 1 }]}>Sector 7G, Underground Industrial Park, Neo-Tokyo, 100-0001</Text>
            </View>
            
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
              <Ionicons name="call-outline" size={18} color={theme.colors.textMuted} style={{ marginRight: 12 }} />
              <Text style={theme.typography.body}>+1 (800) 555-TUNE</Text>
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 20 }}>
              <Ionicons name="mail-outline" size={18} color={theme.colors.textMuted} style={{ marginRight: 12 }} />
              <Text style={theme.typography.body}>builds@thesyndicate.io</Text>
            </View>

            <PremiumButton title="GET DIRECTIONS" onPress={() => alert('Opening Maps...')} />
          </BlurView>
        </View>
      </ScrollView>
    </BackgroundWrapper>
  );
}

function VaultScreen() {
  const [selectedBuild, setSelectedBuild] = useState(null);

  return (
    <BackgroundWrapper>
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        <View style={{ padding: 24, paddingBottom: 10 }}>
          <Text style={[theme.typography.header, { fontSize: 24, color: theme.colors.text }]}>THE VAULT</Text>
          <Text style={[theme.typography.body, { marginTop: 8 }]}>A curated gallery of our most extreme transformations.</Text>
        </View>
        
        <ScrollView contentContainerStyle={{ padding: 24, paddingBottom: 100 }} showsVerticalScrollIndicator={false}>
          {/* Simulated Masonry using two columns */}
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            
            {/* Left Column */}
            <View style={{ width: '48%' }}>
              {vaultBuilds.filter((_, i) => i % 2 === 0).map(build => (
                <TouchableOpacity key={build.id} style={{ marginBottom: 16 }} onPress={() => setSelectedBuild(build)}>
                  <BlurView intensity={30} tint="dark" style={[styles.glassCard, { height: 260 }]}>
                    <Image source={{ uri: build.hero }} style={{ width: '100%', flex: 1 }} />
                    <View style={{ padding: 12 }}>
                      <Text style={{ color: theme.colors.primary, fontSize: 10, fontWeight: '700', letterSpacing: 1, marginBottom: 4 }}>{build.tag}</Text>
                      <Text style={{ color: theme.colors.text, fontSize: 13, fontWeight: '800', textTransform: 'uppercase' }}>{build.title}</Text>
                    </View>
                  </BlurView>
                </TouchableOpacity>
              ))}
            </View>

            {/* Right Column (Staggered) */}
            <View style={{ width: '48%', marginTop: 40 }}>
              {vaultBuilds.filter((_, i) => i % 2 !== 0).map(build => (
                <TouchableOpacity key={build.id} style={{ marginBottom: 16 }} onPress={() => setSelectedBuild(build)}>
                  <BlurView intensity={30} tint="dark" style={[styles.glassCard, { height: 220 }]}>
                    <Image source={{ uri: build.hero }} style={{ width: '100%', flex: 1 }} />
                    <View style={{ padding: 12 }}>
                      <Text style={{ color: theme.colors.primary, fontSize: 10, fontWeight: '700', letterSpacing: 1, marginBottom: 4 }}>{build.tag}</Text>
                      <Text style={{ color: theme.colors.text, fontSize: 13, fontWeight: '800', textTransform: 'uppercase' }}>{build.title}</Text>
                    </View>
                  </BlurView>
                </TouchableOpacity>
              ))}
            </View>

          </View>
        </ScrollView>

        {/* BUILD DETAILS MODAL */}
        <Modal visible={!!selectedBuild} transparent animationType="slide">
          <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.95)' }}>
            <SafeAreaView style={{ flex: 1, padding: 20, justifyContent: 'center' }}>
              <BlurView intensity={60} tint="dark" style={{ borderRadius: 24, overflow: 'hidden', borderWidth: 1, borderColor: theme.colors.glassBorder, maxHeight: '95%' }}>
                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 24 }}>
                  
                  <View style={{ height: 300, width: '100%' }}>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} pagingEnabled>
                      {selectedBuild?.photos.map((photo, idx) => (
                        <Image key={idx} source={{ uri: photo }} style={{ width: width - 42, height: 300 }} resizeMode="cover" />
                      ))}
                    </ScrollView>
                    <View style={{ position: 'absolute', bottom: 10, right: 10, backgroundColor: 'rgba(0,0,0,0.7)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 }}>
                      <Text style={{ color: '#FFF', fontSize: 10, fontWeight: 'bold' }}>SWIPE</Text>
                    </View>
                  </View>
                  
                  <View style={{ padding: 24 }}>
                    <Text style={{ color: theme.colors.primary, fontSize: 12, fontWeight: '800', letterSpacing: 2, marginBottom: 8 }}>{selectedBuild?.tag}</Text>
                    <Text style={[theme.typography.header, { fontSize: 26, color: theme.colors.text, marginBottom: 4 }]}>{selectedBuild?.title}</Text>
                    <Text style={{ color: theme.colors.textMuted, fontSize: 16, fontWeight: '600', marginBottom: 24 }}>{selectedBuild?.car}</Text>
                    
                    <Text style={[theme.typography.body, { fontSize: 14, lineHeight: 24, marginBottom: 30, textAlign: 'justify' }]}>
                      {selectedBuild?.desc}
                    </Text>

                    <Text style={[theme.typography.subHeader, { marginBottom: 16 }]}>BUILD SPECS</Text>
                    <View style={{ marginBottom: 30 }}>
                      {selectedBuild?.specs.map((spec, idx) => (
                        <View key={idx} style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
                          <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: theme.colors.primary, marginRight: 12 }} />
                          <Text style={{ color: theme.colors.text, fontSize: 14 }}>{spec}</Text>
                        </View>
                      ))}
                    </View>

                    <View style={{ flexDirection: 'row', gap: 12 }}>
                      <View style={{ flex: 1 }}>
                        <PremiumButton title="PLAY EXHAUST SOUND" onPress={() => alert('Simulated Exhaust Audio Playing...')} />
                      </View>
                      <TouchableOpacity style={styles.iconBtn} onPress={() => setSelectedBuild(null)}>
                        <Ionicons name="close" size={24} color={theme.colors.text} />
                      </TouchableOpacity>
                    </View>
                  </View>
                </ScrollView>
              </BlurView>
            </SafeAreaView>
          </View>
        </Modal>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}

function ServicesScreen({ navigation }) {
  const [selectedMajor, setSelectedMajor] = useState(null);
  const [expandedId, setExpandedId] = useState(null);

  return (
    <BackgroundWrapper>
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        <ScrollView contentContainerStyle={{ padding: 24, paddingBottom: 100 }} showsVerticalScrollIndicator={false}>
          <Text style={[theme.typography.header, { fontSize: 24, color: theme.colors.text, marginBottom: 24 }]}>SIGNATURE SERVICES</Text>
          
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
            {majorServices.map(item => (
              <TouchableOpacity key={item.id} style={{ width: '48%', marginBottom: 16 }} onPress={() => setSelectedMajor(item)}>
                <BlurView intensity={30} tint="dark" style={styles.glassCard}>
                  <Image source={{ uri: item.imageUrl }} style={{ width: '100%', height: 120 }} />
                  <View style={{ padding: 12 }}>
                    <Text style={{ color: theme.colors.text, fontSize: 13, fontWeight: '800', letterSpacing: 1, textTransform: 'uppercase', lineHeight: 18 }} numberOfLines={2}>{item.title}</Text>
                  </View>
                </BlurView>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={[theme.typography.header, { fontSize: 24, color: theme.colors.text, marginTop: 40, marginBottom: 24 }]}>FULL CATALOG</Text>
          
          {categorizedServices.map((cat, catIdx) => (
            <View key={catIdx} style={{ marginBottom: 30 }}>
              <Text style={[theme.typography.subHeader, { marginBottom: 16 }]}>{cat.title}</Text>
              {cat.items.map(item => (
                <View key={item.id} style={{ marginBottom: 12 }}>
                  <TouchableOpacity onPress={() => setExpandedId(expandedId === item.id ? null : item.id)}>
                    <BlurView intensity={expandedId === item.id ? 40 : 20} tint="dark" style={{ padding: 16, borderRadius: 12, borderWidth: 1, borderColor: theme.colors.glassBorder }}>
                      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Text style={{ color: theme.colors.text, fontSize: 16, fontWeight: '600' }}>{item.title}</Text>
                        <Ionicons name={expandedId === item.id ? "chevron-up" : "chevron-down"} size={20} color={theme.colors.textSecondary} />
                      </View>
                      {expandedId === item.id && (
                        <Text style={[theme.typography.body, { marginTop: 12, fontSize: 13, lineHeight: 20 }]}>
                          {item.desc}
                        </Text>
                      )}
                    </BlurView>
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          ))}
        </ScrollView>

        {/* MODAL FOR MAJOR SERVICE DETAILS */}
        <Modal visible={!!selectedMajor} transparent animationType="slide">
          <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.85)' }}>
            <SafeAreaView style={{ flex: 1, padding: 20, justifyContent: 'center' }}>
              <BlurView intensity={60} tint="dark" style={{ borderRadius: 24, overflow: 'hidden', borderWidth: 1, borderColor: theme.colors.glassBorder, maxHeight: '90%' }}>
                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 24 }}>
                  
                  {/* Photo Gallery Carousel */}
                  <View style={{ height: 250, width: '100%' }}>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} pagingEnabled>
                      {selectedMajor?.photos.map((photo, idx) => (
                        <Image key={idx} source={{ uri: photo }} style={{ width: width - 42, height: 250 }} resizeMode="cover" />
                      ))}
                    </ScrollView>
                    <View style={{ position: 'absolute', bottom: 10, right: 10, backgroundColor: 'rgba(0,0,0,0.7)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 }}>
                      <Text style={{ color: '#FFF', fontSize: 10, fontWeight: 'bold' }}>SWIPE GALLERY</Text>
                    </View>
                  </View>
                  
                  <View style={{ padding: 24 }}>
                    <Text style={[theme.typography.header, { fontSize: 22, color: theme.colors.text, marginBottom: 8 }]}>{selectedMajor?.title}</Text>
                    <Text style={{ color: theme.colors.primary, fontSize: 14, fontWeight: '800', letterSpacing: 2, marginBottom: 20 }}>{selectedMajor?.price}</Text>
                    
                    <Text style={[theme.typography.body, { fontSize: 14, lineHeight: 24, marginBottom: 30, textAlign: 'justify' }]}>
                      {selectedMajor?.detailedDescription}
                    </Text>

                    <View style={{ flexDirection: 'row', gap: 12 }}>
                      <View style={{ flex: 1 }}>
                        <PremiumButton title="PROCEED TO BOOKING" onPress={() => { setSelectedMajor(null); navigation.navigate('Booking'); }} />
                      </View>
                      <TouchableOpacity style={styles.iconBtn} onPress={() => setSelectedMajor(null)}>
                        <Ionicons name="close" size={24} color={theme.colors.text} />
                      </TouchableOpacity>
                    </View>
                  </View>
                </ScrollView>
              </BlurView>
            </SafeAreaView>
          </View>
        </Modal>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}

function JdmAiScreen() {
  const [msg, setMsg] = useState('');
  const [chat, setChat] = useState([
    { id: 1, sender: 'ai', text: 'AI Diagnostics Online. What are we building today?' }
  ]);

  const handleSend = () => {
    if (!msg.trim()) return;
    setChat([...chat, { id: Date.now(), sender: 'user', text: msg }]);
    setMsg('');
    setTimeout(() => {
      setChat(prev => [...prev, { id: Date.now()+1, sender: 'ai', text: 'Data received. Computing optimal ratios. (Backend integration pending...)' }]);
    }, 1000);
  };

  return (
    <BackgroundWrapper>
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        <View style={{ padding: 24, paddingBottom: 10 }}>
          <Text style={[theme.typography.header, { fontSize: 24, color: theme.colors.text }]}>AI ASSISTANT</Text>
        </View>
        
        <FlatList 
          data={chat}
          keyExtractor={item => item.id.toString()}
          contentContainerStyle={{ padding: 24, paddingBottom: 40 }}
          renderItem={({ item }) => (
            <View style={[styles.chatBubbleWrapper, item.sender === 'user' ? styles.chatUser : styles.chatAi]}>
              <BlurView intensity={item.sender === 'user' ? 60 : 30} tint={item.sender === 'user' ? 'light' : 'dark'} style={styles.glassChat}>
                <Text style={[{ fontSize: 15, lineHeight: 22 }, item.sender === 'user' ? { color: '#000', fontWeight: '500' } : { color: theme.colors.text }]}>
                  {item.text}
                </Text>
              </BlurView>
            </View>
          )}
        />

        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} keyboardVerticalOffset={90}>
          <View style={{ padding: 16, paddingBottom: 30 }}>
            <BlurView intensity={40} tint="dark" style={styles.inputContainer}>
              <TextInput 
                style={styles.input} 
                placeholder="Ask about a build or parts..." 
                placeholderTextColor={theme.colors.textMuted}
                value={msg}
                onChangeText={setMsg}
              />
              <TouchableOpacity style={styles.sendBtn} onPress={handleSend}>
                <Ionicons name="send" size={18} color="#000" />
              </TouchableOpacity>
            </BlurView>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}

function BookingScreen() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [showCompany, setShowCompany] = useState(false);
  const [carModel, setCarModel] = useState('');
  const [showModel, setShowModel] = useState(false);
  const [selectedDate, setSelectedDate] = useState('25');
  const [selectedTime, setSelectedTime] = useState('10:00 AM');

  const dates = [{ day: 'MON', date: '24' }, { day: 'TUE', date: '25' }, { day: 'WED', date: '26' }, { day: 'THU', date: '27' }, { day: 'FRI', date: '28' }];
  const times = ['09:00 AM', '10:00 AM', '11:30 AM', '01:00 PM', '03:00 PM', '04:30 PM'];

  const companies = ['Nissan', 'Toyota', 'Porsche', 'BMW', 'Lamborghini'];
  const modelsMap = {
    'Nissan': ['Skyline R34', 'GT-R R35', 'Silvia S15'],
    'Toyota': ['Supra MK4', 'Supra MK5', 'GR86'],
    'Porsche': ['911 GT3', 'Taycan', 'Mission E'],
    'BMW': ['M3 G80', 'M4', 'M5 CS'],
    'Lamborghini': ['Huracan', 'Aventador', 'Urus'],
  };

  const handleBook = () => {
    if (!name || !phone || !company || !carModel) {
      alert('Please fill out all fields.');
      return;
    }
    alert(`Booking Confirmed for ${name}\n${company} ${carModel}\n${selectedDate} at ${selectedTime}`);
  };

  return (
    <BackgroundWrapper>
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        <ScrollView contentContainerStyle={{ padding: 24, paddingBottom: 100 }} showsVerticalScrollIndicator={false}>
          <Text style={[theme.typography.header, { fontSize: 24, color: theme.colors.text, marginBottom: 8 }]}>SECURE A SLOT</Text>
          <Text style={[theme.typography.body, { marginBottom: 30 }]}>Consultations are strictly by appointment only.</Text>

          <Text style={[theme.typography.subHeader, { marginBottom: 12 }]}>PERSONAL DETAILS</Text>
          <BlurView intensity={20} tint="dark" style={styles.formInputContainer}>
            <TextInput style={styles.formInput} placeholder="Full Name" placeholderTextColor={theme.colors.textMuted} value={name} onChangeText={setName} />
          </BlurView>
          <BlurView intensity={20} tint="dark" style={[styles.formInputContainer, { marginBottom: 30 }]}>
            <TextInput style={styles.formInput} placeholder="Phone Number" placeholderTextColor={theme.colors.textMuted} value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
          </BlurView>

          <Text style={[theme.typography.subHeader, { marginBottom: 12 }]}>VEHICLE DETAILS</Text>
          <TouchableOpacity onPress={() => { setShowCompany(!showCompany); setShowModel(false); }}>
            <BlurView intensity={20} tint="dark" style={styles.formDropdown}>
              <Text style={{ color: company ? theme.colors.text : theme.colors.textMuted, fontSize: 15 }}>{company || 'Select Car Company'}</Text>
              <Ionicons name={showCompany ? "chevron-up" : "chevron-down"} size={20} color={theme.colors.textMuted} />
            </BlurView>
          </TouchableOpacity>
          {showCompany && (
            <BlurView intensity={30} tint="dark" style={styles.dropdownList}>
              {companies.map(c => (
                <TouchableOpacity key={c} style={styles.dropdownItem} onPress={() => { setCompany(c); setCarModel(''); setShowCompany(false); }}>
                  <Text style={{ color: theme.colors.text }}>{c}</Text>
                </TouchableOpacity>
              ))}
            </BlurView>
          )}

          <TouchableOpacity onPress={() => { if(company) setShowModel(!showModel); else alert('Select a company first.'); }}>
            <BlurView intensity={20} tint="dark" style={[styles.formDropdown, { marginBottom: 30 }]}>
              <Text style={{ color: carModel ? theme.colors.text : theme.colors.textMuted, fontSize: 15 }}>{carModel || 'Select Car Model'}</Text>
              <Ionicons name={showModel ? "chevron-up" : "chevron-down"} size={20} color={theme.colors.textMuted} />
            </BlurView>
          </TouchableOpacity>
          {showModel && company && (
            <BlurView intensity={30} tint="dark" style={styles.dropdownList}>
              {modelsMap[company].map(m => (
                <TouchableOpacity key={m} style={styles.dropdownItem} onPress={() => { setCarModel(m); setShowModel(false); }}>
                  <Text style={{ color: theme.colors.text }}>{m}</Text>
                </TouchableOpacity>
              ))}
            </BlurView>
          )}

          <Text style={[theme.typography.subHeader, { marginBottom: 12 }]}>DATE</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 30 }}>
            {dates.map((item, index) => (
              <TouchableOpacity key={index} onPress={() => setSelectedDate(item.date)} style={{ marginRight: 16 }}>
                <BlurView intensity={selectedDate === item.date ? 60 : 20} tint={selectedDate === item.date ? 'light' : 'dark'} style={styles.glassSelector}>
                  <Text style={[{ color: theme.colors.textSecondary, fontSize: 12, fontWeight: '700', letterSpacing: 1, marginBottom: 8 }, selectedDate === item.date && { color: '#000' }]}>{item.day}</Text>
                  <Text style={[{ color: theme.colors.text, fontSize: 24, fontWeight: '900' }, selectedDate === item.date && { color: '#000' }]}>{item.date}</Text>
                </BlurView>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <Text style={[theme.typography.subHeader, { marginBottom: 12 }]}>TIME</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12, marginBottom: 40 }}>
            {times.map((time, index) => (
              <TouchableOpacity key={index} style={{ width: '48%' }} onPress={() => setSelectedTime(time)}>
                <BlurView intensity={selectedTime === time ? 60 : 20} tint={selectedTime === time ? 'light' : 'dark'} style={[styles.glassSelector, { width: '100%', height: 60 }]}>
                  <Text style={[{ color: theme.colors.textSecondary, fontSize: 14, fontWeight: '700', letterSpacing: 1 }, selectedTime === time && { color: '#000' }]}>{time}</Text>
                </BlurView>
              </TouchableOpacity>
            ))}
          </View>

          <PremiumButton title="CONFIRM BOOKING" onPress={handleBook} />
        </ScrollView>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}

// --- NAVIGATION ---
const Tab = createBottomTabNavigator();
const navTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: 'transparent',
  },
};

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer theme={navTheme}>
        <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
        <Tab.Navigator screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName = route.name === 'Home' ? 'home' : 
                           route.name === 'Vault' ? 'grid' : 
                           route.name === 'Services' ? 'car-sport' : 
                           route.name === 'JDM AI' ? 'hardware-chip' : 'calendar';
            return <Ionicons name={focused ? iconName : `${iconName}-outline`} size={size} color={color} />;
          },
          tabBarActiveTintColor: theme.colors.text, 
          tabBarInactiveTintColor: theme.colors.textMuted,
          tabBarBackground: () => (
            <BlurView intensity={50} tint="dark" style={StyleSheet.absoluteFill} />
          ),
          tabBarStyle: { 
            position: 'absolute',
            borderTopWidth: 0,
            elevation: 0,
            paddingTop: 10,
            height: Platform.OS === 'ios' ? 90 : 70,
          },
          tabBarLabelStyle: { fontSize: 10, fontWeight: '800', letterSpacing: 1, marginTop: 4 },
          headerShown: false,
        })}>
          <Tab.Screen name="Home" component={HomeScreen} />
          <Tab.Screen name="Vault" component={VaultScreen} />
          <Tab.Screen name="Services" component={ServicesScreen} />
          <Tab.Screen name="JDM AI" component={JdmAiScreen} />
          <Tab.Screen name="Booking" component={BookingScreen} />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  bgImage: { flex: 1, backgroundColor: '#000' },
  bgOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.6)' },
  glassCard: { borderRadius: 16, overflow: 'hidden', borderWidth: 1, borderColor: theme.colors.glassBorder, backgroundColor: theme.colors.glassBg },
  horizCardTouch: { width: 280, marginRight: 16, borderRadius: 16, shadowColor: '#000', shadowOpacity: 0.3, shadowRadius: 10, shadowOffset: { width: 0, height: 10 } },
  btnGlass: { paddingVertical: 18, paddingHorizontal: 24, borderRadius: 12, justifyContent: 'center', alignItems: 'center', overflow: 'hidden', borderWidth: 1, borderColor: 'rgba(255,255,255,0.4)' },
  btnText: { color: '#000', fontSize: 14, fontWeight: '800', letterSpacing: 2, textTransform: 'uppercase' },
  iconBtn: { width: 56, height: 56, borderRadius: 12, justifyContent: 'center', alignItems: 'center', overflow: 'hidden', borderWidth: 1, borderColor: 'rgba(255,255,255,0.4)' },
  glassSelector: { width: 80, height: 100, borderRadius: 16, justifyContent: 'center', alignItems: 'center', overflow: 'hidden', borderWidth: 1, borderColor: theme.colors.glassBorder },
  chatBubbleWrapper: { maxWidth: '85%', marginBottom: 16, borderRadius: 16, overflow: 'hidden' },
  chatAi: { alignSelf: 'flex-start' },
  chatUser: { alignSelf: 'flex-end' },
  glassChat: { padding: 16, borderWidth: 1, borderColor: theme.colors.glassBorder },
  inputContainer: { flexDirection: 'row', padding: 8, paddingLeft: 16, borderRadius: 24, alignItems: 'center', overflow: 'hidden', borderWidth: 1, borderColor: theme.colors.glassBorder },
  input: { flex: 1, color: theme.colors.text, fontSize: 15, marginRight: 12 },
  sendBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#FFF', justifyContent: 'center', alignItems: 'center' },
  formInputContainer: { borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: theme.colors.glassBorder, marginBottom: 12 },
  formInput: { color: theme.colors.text, fontSize: 15, padding: 16 },
  formDropdown: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: theme.colors.glassBorder, marginBottom: 12 },
  dropdownList: { borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: theme.colors.glassBorder, marginBottom: 12, marginTop: -8 },
  dropdownItem: { padding: 16, borderBottomWidth: 0.5, borderBottomColor: theme.colors.glassBorder }
});
