import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
} from 'react-native';

import { useState } from 'react';

export default function App() {
  const [screen, setScreen] = useState('home');
  const [mode, setMode] = useState('book');
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [appointment, setAppointment] = useState(null);
  const API_URL = 'http://10.117.28.241:5000/api/appointments';

  const doctors = [
    { name: 'Dr. Ahmed Khan', short: 'AK', specialty: 'Heart Specialist', fee: 'Rs. 1500', experience: '10 Years', timing: '9 AM - 5 PM', color: '#0E7C7B' },
    { name: 'Dr. Sara Ali', short: 'SA', specialty: 'Skin Specialist', fee: 'Rs. 1000', experience: '7 Years', timing: '10 AM - 4 PM', color: '#7C5CFF' },
    { name: 'Dr. Usman', short: 'DU', specialty: 'General Physician', fee: 'Rs. 800', experience: '5 Years', timing: '8 AM - 8 PM', color: '#E67E22' },
  ];

  const BottomBar = () => (
    <View style={styles.bottomBar}>
      <TouchableOpacity style={styles.bottomItem} onPress={() => setScreen('home')}>
        <Text style={[styles.bottomLabel, screen === 'home' && styles.active]}>Home</Text>
        {screen === 'home' && <View style={styles.dot} />}
      </TouchableOpacity>
      <TouchableOpacity style={styles.bottomItem} onPress={() => { setMode('book'); setScreen('doctors'); }}>
        <Text style={[styles.bottomLabel, screen === 'doctors' && styles.active]}>Doctors</Text>
        {screen === 'doctors' && <View style={styles.dot} />}
      </TouchableOpacity>
      <TouchableOpacity style={styles.bottomItem} onPress={() => setScreen('appointments')}>
        <Text style={[styles.bottomLabel, screen === 'appointments' && styles.active]}>Appointments</Text>
        {screen === 'appointments' && <View style={styles.dot} />}
      </TouchableOpacity>
    </View>
  );

  if (screen === 'home') {
    return (
      <View style={styles.main}>
        <ScrollView style={styles.page} showsVerticalScrollIndicator={false}>
          <View style={styles.topHeader}>
            <Text style={styles.hello}>Hello, Welcome 👋</Text>
            <Text style={styles.bigTitle}>Find Your Doctor</Text>
            <Text style={styles.helloSub}>Book appointment in 1 minute</Text>
          </View>
          <View style={styles.heroCard}>
            <Text style={styles.heroTitle}>Hospital Appointment</Text>
            <Text style={styles.heroSub}>Trusted doctors, easy booking, no waiting.</Text>
            <TouchableOpacity style={styles.heroBtn} onPress={() => { setMode('book'); setScreen('doctors'); }}>
              <Text style={styles.heroBtnText}>Book Now →</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <TouchableOpacity style={styles.actionCard} onPress={() => { setMode('book'); setScreen('doctors'); }}>
            <View style={[styles.iconBox, { backgroundColor: '#E6F4F3' }]}><Text style={styles.iconText}>＋</Text></View>
            <View style={{ flex: 1 }}>
              <Text style={styles.actionTitle}>Book Appointment</Text>
              <Text style={styles.actionSub}>Choose doctor & time</Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionCard} onPress={() => { setMode('view'); setScreen('doctors'); }}>
            <View style={[styles.iconBox, { backgroundColor: '#EEEAFF' }]}><Text style={styles.iconText}>◉</Text></View>
            <View style={{ flex: 1 }}>
              <Text style={styles.actionTitle}>View Doctors</Text>
              <Text style={styles.actionSub}>See specialists & fee</Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionCard} onPress={() => setScreen('appointments')}>
            <View style={[styles.iconBox, { backgroundColor: '#FFF2E0' }]}><Text style={styles.iconText}>◷</Text></View>
            <View style={{ flex: 1 }}>
              <Text style={styles.actionTitle}>My Appointments</Text>
              <Text style={styles.actionSub}>View or cancel booking</Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
          <Text style={styles.sectionTitle}>Popular Doctors</Text>
          {doctors.slice(0, 2).map((d, i) => (
            <View key={i} style={styles.miniCard}>
              <View style={[styles.avatar, { backgroundColor: d.color }]}><Text style={styles.avatarText}>{d.short}</Text></View>
              <View style={{ flex: 1 }}>
                <Text style={styles.miniName}>{d.name}</Text>
                <Text style={styles.miniSub}>{d.specialty} • {d.fee}</Text>
              </View>
              <TouchableOpacity style={styles.smallBtn} onPress={() => { setSelectedDoctor(d.name); setMode('book'); setScreen('booking'); }}>
                <Text style={styles.smallBtnText}>Book</Text>
              </TouchableOpacity>
            </View>
          ))}
          <View style={{ height: 20 }} />
        </ScrollView>
        <BottomBar />
        <StatusBar style="auto" />
      </View>
    );
  }

  if (screen === 'doctors') {
    return (
      <View style={styles.main}>
        <View style={styles.page}>
          <Text style={styles.pageTitle}>{mode === 'book' ? 'Book Appointment' : 'Our Doctors'}</Text>
          <Text style={styles.pageSub}>{mode === 'book' ? 'Select a doctor to book' : 'Trusted & verified doctors'}</Text>
          <ScrollView showsVerticalScrollIndicator={false}>
            {doctors.map((doctor, index) => (
              <View style={styles.card} key={index}>
                <View style={styles.cardTop}>
                  <View style={[styles.avatarBig, { backgroundColor: doctor.color }]}><Text style={styles.avatarTextBig}>{doctor.short}</Text></View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.doctorName}>{doctor.name}</Text>
                    <Text style={styles.specialty}>{doctor.specialty}</Text>
                    <View style={styles.feeBadge}><Text style={styles.feeBadgeText}>{doctor.fee}</Text></View>
                  </View>
                </View>
                <View style={styles.divider} />
                <Text style={styles.detailText}>Experience: {doctor.experience}  •  Timing: {doctor.timing}</Text>
                {mode === 'book' ? (
                  <TouchableOpacity style={styles.primaryBtn} onPress={() => { setSelectedDoctor(doctor.name); setScreen('booking'); }}>
                    <Text style={styles.primaryBtnText}>Book Appointment</Text>
                  </TouchableOpacity>
                ) : (
                  <TouchableOpacity style={styles.secondaryBtn} onPress={() => Alert.alert(doctor.name, `${doctor.specialty}\nFee: ${doctor.fee}\nExperience: ${doctor.experience}\nTiming: ${doctor.timing}`)}>
                    <Text style={styles.secondaryBtnText}>View Details</Text>
                  </TouchableOpacity>
                )}
              </View>
            ))}
            <View style={{ height: 20 }} />
          </ScrollView>
        </View>
        <BottomBar />
        <StatusBar style="auto" />
      </View>
    );
  }

  if (screen === 'booking') {
    return (
      <View style={styles.main}>
        <ScrollView style={styles.page} showsVerticalScrollIndicator={false}>
          <TouchableOpacity onPress={() => setScreen('doctors')}><Text style={styles.back}>← Back</Text></TouchableOpacity>
          <Text style={styles.pageTitle}>Book Appointment</Text>
          <Text style={styles.pageSub}>Fill your details to confirm</Text>
          <View style={styles.formCard}>
            <Text style={styles.label}>Patient Name</Text>
            <TextInput style={styles.input} placeholder="e.g. Yawar Anees" value={patientName} onChangeText={setPatientName} />
            <Text style={styles.label}>Phone Number</Text>
            <TextInput style={styles.input} placeholder="03xx-xxxxxxx" keyboardType="phone-pad" value={phone} onChangeText={setPhone} />
            <Text style={styles.label}>Doctor</Text>
            <TextInput style={styles.inputDisabled} value={selectedDoctor} editable={false} />
            <Text style={styles.label}>Date</Text>
            <TextInput style={styles.input} placeholder="28/11/2026" value={date} onChangeText={setDate} />
            <Text style={styles.label}>Time</Text>
            <TextInput style={styles.input} placeholder="10:00 AM" value={time} onChangeText={setTime} />
            <TouchableOpacity
              style={styles.primaryBtn}
              onPress={async () => {
                if (patientName.trim() === '' || phone.trim() === '' || date.trim() === '' || time.trim() === '') {
                  Alert.alert('Missing Information', 'Please fill all fields.');
                } else {
                  try {
                    const response = await fetch(API_URL, {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({ patientName, phone, doctor: selectedDoctor, date, time }),
                    });
                    const data = await response.json();
                    // FIX: Backend chahe koi bhi format bheje, hum apna likha hua data hi dikhayenge
                    const saved = data.appointment || data.data || data;
                    setAppointment({
                      patientName: saved.patientName || saved.name || patientName,
                      phone: saved.phone || phone,
                      doctor: saved.doctor || saved.doctorName || selectedDoctor,
                      date: saved.date || date,
                      time: saved.time || time,
                      _id: saved._id || saved.id,
                    });
                    Alert.alert('Success', 'Appointment booked successfully. Backend me save ho gaya!', [
                      { text: 'OK', onPress: () => { setPatientName(''); setPhone(''); setDate(''); setTime(''); setScreen('appointments'); } },
                    ]);
                  } catch (e) {
                    Alert.alert('Error', 'Backend se connect nahi ho raha. Backend chal raha hai?');
                  }
                }
              }}
            >
              <Text style={styles.primaryBtnText}>Confirm Appointment</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
        <BottomBar />
        <StatusBar style="auto" />
      </View>
    );
  }

  return (
    <View style={styles.main}>
      <View style={styles.page}>
        <Text style={styles.pageTitle}>My Appointments</Text>
        <Text style={styles.pageSub}>Your upcoming bookings</Text>
        {appointment ? (
          <View style={styles.card}>
            <Text style={styles.appointName}>{appointment.patientName}</Text>
            <Text style={styles.specialty}>{appointment.doctor}</Text>
            <View style={styles.divider} />
            <Text style={styles.detailText}>Phone: {appointment.phone}</Text>
            <Text style={styles.detailText}>Date: {appointment.date}</Text>
            <Text style={styles.detailText}>Time: {appointment.time}</Text>
            <View style={styles.confirmedBadge}><Text style={styles.confirmedText}>● Confirmed</Text></View>
            <TouchableOpacity
              style={styles.cancelBtn}
              onPress={() => Alert.alert('Cancel Appointment', 'Are you sure?', [
                { text: 'No', style: 'cancel' },
                { text: 'Yes, Cancel', onPress: () => { setAppointment(null); Alert.alert('Cancelled', 'Appointment cancelled.'); } },
              ])}
            >
              <Text style={styles.cancelBtnText}>Cancel Appointment</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>No appointments yet</Text>
            <Text style={styles.emptySub}>You have not booked any appointment.</Text>
            <TouchableOpacity style={styles.primaryBtn} onPress={() => { setMode('book'); setScreen('doctors'); }}>
              <Text style={styles.primaryBtnText}>Book an Appointment</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
      <BottomBar />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  main: { flex: 1, backgroundColor: '#F6F8FB' },
  page: { flex: 1, padding: 20, paddingTop: 50 },
  topHeader: { marginBottom: 18 },
  hello: { fontSize: 15, color: '#6B7A8F' },
  bigTitle: { fontSize: 28, fontWeight: '800', color: '#0F2340', marginTop: 4 },
  helloSub: { fontSize: 14, color: '#8A99AD', marginTop: 4 },
  heroCard: { backgroundColor: '#0E7C7B', padding: 20, borderRadius: 18, marginBottom: 22 },
  heroTitle: { color: '#fff', fontSize: 19, fontWeight: '700' },
  heroSub: { color: '#D6ECEB', fontSize: 13, marginTop: 6, lineHeight: 18 },
  heroBtn: { backgroundColor: '#fff', paddingVertical: 10, paddingHorizontal: 16, borderRadius: 10, alignSelf: 'flex-start', marginTop: 14 },
  heroBtnText: { color: '#0E7C7B', fontWeight: '700', fontSize: 14 },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: '#0F2340', marginBottom: 12, marginTop: 4 },
  actionCard: { backgroundColor: '#fff', flexDirection: 'row', alignItems: 'center', padding: 14, borderRadius: 14, marginBottom: 10, elevation: 1 },
  iconBox: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  iconText: { fontSize: 20, color: '#0F2340' },
  actionTitle: { fontSize: 15, fontWeight: '700', color: '#0F2340' },
  actionSub: { fontSize: 12, color: '#8A99AD', marginTop: 2 },
  arrow: { fontSize: 24, color: '#CBD5E1' },
  miniCard: { backgroundColor: '#fff', flexDirection: 'row', alignItems: 'center', padding: 12, borderRadius: 14, marginBottom: 10 },
  avatar: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  avatarText: { color: '#fff', fontWeight: '800' },
  miniName: { fontSize: 15, fontWeight: '700', color: '#0F2340' },
  miniSub: { fontSize: 12, color: '#8A99AD', marginTop: 2 },
  smallBtn: { backgroundColor: '#0E7C7B', paddingVertical: 8, paddingHorizontal: 14, borderRadius: 8 },
  smallBtnText: { color: '#fff', fontSize: 13, fontWeight: '700' },
  pageTitle: { fontSize: 26, fontWeight: '800', color: '#0F2340' },
  pageSub: { fontSize: 14, color: '#8A99AD', marginTop: 6, marginBottom: 20 },
  back: { color: '#0E7C7B', fontWeight: '700', marginBottom: 16, fontSize: 15 },
  card: { backgroundColor: '#fff', padding: 16, borderRadius: 16, marginBottom: 14, elevation: 2 },
  cardTop: { flexDirection: 'row' },
  avatarBig: { width: 58, height: 58, borderRadius: 29, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  avatarTextBig: { color: '#fff', fontWeight: '800', fontSize: 16 },
  doctorName: { fontSize: 18, fontWeight: '800', color: '#0F2340' },
  specialty: { fontSize: 14, color: '#0E7C7B', fontWeight: '600', marginTop: 3 },
  feeBadge: { backgroundColor: '#EEF6F6', paddingVertical: 4, paddingHorizontal: 10, borderRadius: 20, alignSelf: 'flex-start', marginTop: 8 },
  feeBadgeText: { color: '#0E7C7B', fontSize: 12, fontWeight: '700' },
  divider: { height: 1, backgroundColor: '#EEF2F6', marginVertical: 12 },
  detailText: { fontSize: 13, color: '#5B6B82', marginBottom: 4 },
  primaryBtn: { backgroundColor: '#0E7C7B', padding: 14, borderRadius: 12, alignItems: 'center', marginTop: 12 },
  primaryBtnText: { color: '#fff', fontSize: 15, fontWeight: '700' },
  secondaryBtn: { backgroundColor: '#F1F5F9', padding: 14, borderRadius: 12, alignItems: 'center', marginTop: 12 },
  secondaryBtnText: { color: '#0F2340', fontSize: 15, fontWeight: '700' },
  formCard: { backgroundColor: '#fff', padding: 18, borderRadius: 16 },
  label: { fontSize: 13, fontWeight: '700', color: '#0F2340', marginBottom: 6, marginTop: 12 },
  input: { borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 10, padding: 13, fontSize: 15, backgroundColor: '#F8FAFC' },
  inputDisabled: { borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 10, padding: 13, fontSize: 15, backgroundColor: '#EEF2F6', color: '#64748B' },
  appointName: { fontSize: 19, fontWeight: '800', color: '#0F2340' },
  confirmedBadge: { backgroundColor: '#E6F7ED', paddingVertical: 7, paddingHorizontal: 10, borderRadius: 20, alignSelf: 'flex-start', marginTop: 10 },
  confirmedText: { color: '#15803D', fontWeight: '700', fontSize: 12 },
  cancelBtn: { borderWidth: 1, borderColor: '#FECACA', padding: 13, borderRadius: 12, alignItems: 'center', marginTop: 14 },
  cancelBtnText: { color: '#DC2626', fontWeight: '700', fontSize: 14 },
  emptyCard: { backgroundColor: '#fff', padding: 22, borderRadius: 16, alignItems: 'center' },
  emptyTitle: { fontSize: 17, fontWeight: '700', color: '#0F2340' },
  emptySub: { fontSize: 13, color: '#8A99AD', marginTop: 6, marginBottom: 8 },
  bottomBar: { flexDirection: 'row', backgroundColor: '#fff', paddingTop: 12, paddingBottom: 20, borderTopWidth: 1, borderTopColor: '#E2E8F0' },
  bottomItem: { flex: 1, alignItems: 'center' },
  bottomLabel: { fontSize: 13, fontWeight: '600', color: '#94A3B8' },
  active: { color: '#0E7C7B', fontWeight: '800' },
  dot: { width: 5, height: 5, borderRadius: 3, backgroundColor: '#0E7C7B', marginTop: 5 },
});