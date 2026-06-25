import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity } from 'react-native';
import { theme, servicesData } from '../data/dummyData';

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* Hero Section */}
      <View style={styles.heroContainer}>
        <Image 
          source={{ uri: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=1200&q=80' }} 
          style={styles.heroImage} 
        />
        <View style={styles.heroOverlay}>
          <Text style={styles.heroTitle}>ELEVATE YOUR DRIVE</Text>
          <Text style={styles.heroSubtitle}>Premium Automotive Customization</Text>
          <TouchableOpacity 
            style={styles.heroButton}
            onPress={() => navigation.navigate('Booking')}
          >
            <Text style={styles.heroButtonText}>Book Consultation</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* About Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>ABOUT US</Text>
        <Text style={styles.aboutText}>
          We are the premier destination for high-end vehicle modifications. From bespoke interior tailoring to performance tuning and custom vinyl wraps, our artisans craft automotive masterpieces.
        </Text>
      </View>

      {/* Featured Services */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>FEATURED SERVICES</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
          {servicesData.slice(0, 3).map((service) => (
            <TouchableOpacity 
              key={service.id} 
              style={styles.serviceCard}
              onPress={() => navigation.navigate('Services')}
            >
              <Image source={{ uri: service.imageUrl }} style={styles.serviceImage} />
              <View style={styles.serviceCardContent}>
                <Text style={styles.serviceTitle}>{service.title}</Text>
                <Text style={styles.servicePrice}>Starting at {service.price}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  contentContainer: {
    paddingBottom: 40,
  },
  heroContainer: {
    height: 350,
    width: '100%',
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  heroTitle: {
    color: theme.colors.text,
    fontSize: 32,
    fontWeight: 'bold',
    letterSpacing: 2,
    textAlign: 'center',
    marginBottom: 10,
  },
  heroSubtitle: {
    color: theme.colors.textSecondary,
    fontSize: 16,
    marginBottom: 30,
    textAlign: 'center',
  },
  heroButton: {
    backgroundColor: theme.colors.primary,
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 8,
  },
  heroButtonText: {
    color: theme.colors.text,
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 1,
  },
  section: {
    padding: 20,
    marginTop: 10,
  },
  sectionTitle: {
    color: theme.colors.text,
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1.5,
    marginBottom: 15,
  },
  aboutText: {
    color: theme.colors.textSecondary,
    fontSize: 15,
    lineHeight: 24,
  },
  horizontalScroll: {
    marginTop: 10,
  },
  serviceCard: {
    width: 260,
    backgroundColor: theme.colors.surface,
    borderRadius: 12,
    marginRight: 15,
    overflow: 'hidden',
  },
  serviceImage: {
    width: '100%',
    height: 150,
  },
  serviceCardContent: {
    padding: 15,
  },
  serviceTitle: {
    color: theme.colors.text,
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  servicePrice: {
    color: theme.colors.primary,
    fontSize: 14,
    fontWeight: '600',
  },
});
