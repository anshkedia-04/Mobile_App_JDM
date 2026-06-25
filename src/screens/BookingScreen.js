import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { theme } from '../data/dummyData';

export default function BookingScreen() {
  const [selectedDate, setSelectedDate] = useState('25');
  const [selectedTime, setSelectedTime] = useState('10:00 AM');

  const dates = [
    { day: 'Mon', date: '24' },
    { day: 'Tue', date: '25' },
    { day: 'Wed', date: '26' },
    { day: 'Thu', date: '27' },
    { day: 'Fri', date: '28' },
  ];

  const times = [
    '09:00 AM', '10:00 AM', '11:30 AM', '01:00 PM', '03:00 PM', '04:30 PM'
  ];

  const handleBooking = () => {
    Alert.alert(
      "Booking Confirmed!",
      `Your appointment is set for ${selectedDate} at ${selectedTime}. Our team will contact you shortly.`,
      [{ text: "OK" }]
    );
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Schedule Consultation</Text>
      <Text style={styles.subtitle}>Select a date and time to bring in your vehicle.</Text>

      {/* Date Picker (Mock) */}
      <Text style={styles.sectionTitle}>Select Date</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.dateScroll}>
        {dates.map((item, index) => (
          <TouchableOpacity 
            key={index} 
            style={[
              styles.dateCard, 
              selectedDate === item.date && styles.dateCardActive
            ]}
            onPress={() => setSelectedDate(item.date)}
          >
            <Text style={[styles.dayText, selectedDate === item.date && styles.textActive]}>
              {item.day}
            </Text>
            <Text style={[styles.dateText, selectedDate === item.date && styles.textActive]}>
              {item.date}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Time Picker (Mock) */}
      <Text style={styles.sectionTitle}>Select Time</Text>
      <View style={styles.timeGrid}>
        {times.map((time, index) => (
          <TouchableOpacity 
            key={index} 
            style={[
              styles.timeCard, 
              selectedTime === time && styles.timeCardActive
            ]}
            onPress={() => setSelectedTime(time)}
          >
            <Text style={[styles.timeText, selectedTime === time && styles.textActive]}>
              {time}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.confirmButton} onPress={handleBooking}>
        <Text style={styles.confirmButtonText}>Confirm Booking</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    color: theme.colors.text,
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    color: theme.colors.textSecondary,
    fontSize: 16,
    marginBottom: 30,
  },
  sectionTitle: {
    color: theme.colors.text,
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
  },
  dateScroll: {
    marginBottom: 30,
  },
  dateCard: {
    width: 70,
    height: 90,
    backgroundColor: theme.colors.surface,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  dateCardActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  dayText: {
    color: theme.colors.textSecondary,
    fontSize: 14,
    marginBottom: 5,
  },
  dateText: {
    color: theme.colors.text,
    fontSize: 22,
    fontWeight: 'bold',
  },
  timeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 40,
  },
  timeCard: {
    width: '48%',
    backgroundColor: theme.colors.surface,
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  timeCardActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  timeText: {
    color: theme.colors.text,
    fontSize: 16,
    fontWeight: '500',
  },
  textActive: {
    color: theme.colors.text,
  },
  confirmButton: {
    backgroundColor: theme.colors.primary,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  confirmButtonText: {
    color: theme.colors.text,
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});
