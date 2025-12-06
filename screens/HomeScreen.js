import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const [fadeAnim] = useState(new Animated.Value(0));
  const [slideAnim] = useState(new Animated.Value(50));

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <LinearGradient
        colors={['#0D7C66', '#41B8A6']}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.headerContent}>
          <Text style={styles.logo}>💧 AquaSmartUz</Text>
          <Text style={styles.headerTitle}>Aqlli suv boshqaruvi</Text>
          <Text style={styles.headerSubtitle}>
            Real vaqtda suv resurslarini kuzatib boring
          </Text>
        </View>
      </LinearGradient>

      {/* Alert Card */}
      <Animated.View
        style={[
          styles.alertCard,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          },
        ]}
      >
        <View style={styles.alertIcon}>
          <Text style={styles.alertEmoji}>⚠️</Text>
        </View>
        <View style={styles.alertContent}>
          <Text style={styles.alertTitle}>Diqqat talab qilinadi</Text>
          <Text style={styles.alertText}>
            2-dala: tuproq namligi 45% ga tushdi
          </Text>
        </View>
        <TouchableOpacity style={styles.alertButton}>
          <Text style={styles.alertButtonText}>Ko'rish</Text>
        </TouchableOpacity>
      </Animated.View>

      {/* Stats Grid */}
      <View style={styles.statsGrid}>
        <StatCard
          icon="💧"
          value="12,450"
          unit="litr"
          label="Bugun tejaldi"
          color="#0D7C66"
          delay={100}
        />
        <StatCard
          icon="📊"
          value="87%"
          unit=""
          label="Tizim samaradorligi"
          color="#2D9CDB"
          delay={200}
        />
        <StatCard
          icon="🌱"
          value="8.5"
          unit="gektar"
          label="Faol dala"
          color="#41B8A6"
          delay={300}
        />
        <StatCard
          icon="⏱️"
          value="24/7"
          unit=""
          label="Monitoring"
          color="#F2C94C"
          delay={400}
        />
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Tezkor harakatlar</Text>
        <View style={styles.actionsGrid}>
          <ActionButton icon="🚿" label="Sug'orishni boshlash" />
          <ActionButton icon="⏸️" label="Sug'orishni to'xtatish" />
          <ActionButton icon="📋" label="Hisobot olish" />
          <ActionButton icon="⚙️" label="Sozlamalar" />
        </View>
      </View>

      {/* Recent Activity */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>So'nggi faoliyat</Text>
        <ActivityItem
          icon="💧"
          title="Sug'orish yakunlandi"
          subtitle="1-dala • 45 daqiqa oldin"
          time="14:30"
        />
        <ActivityItem
          icon="📊"
          title="Suv sarfi kamaydi"
          subtitle="2-dala • 35% tejash"
          time="12:15"
        />
        <ActivityItem
          icon="⚠️"
          title="Namlik darajasi past"
          subtitle="3-dala • Tekshirish kerak"
          time="10:20"
        />
      </View>

      {/* Bottom Spacing */}
      <View style={{ height: 30 }} />
    </ScrollView>
  );
}

// Stat Card Component
const StatCard = ({ icon, value, unit, label, color, delay }) => {
  const [scaleAnim] = useState(new Animated.Value(0.8));

  useEffect(() => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      delay: delay,
      tension: 50,
      friction: 7,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <Animated.View
      style={[styles.statCard, { transform: [{ scale: scaleAnim }] }]}
    >
      <LinearGradient
        colors={[color + '15', color + '05']}
        style={styles.statGradient}
      >
        <Text style={styles.statIcon}>{icon}</Text>
        <View style={styles.statContent}>
          <View style={styles.statValueRow}>
            <Text style={[styles.statValue, { color }]}>{value}</Text>
            {unit ? <Text style={styles.statUnit}>{unit}</Text> : null}
          </View>
          <Text style={styles.statLabel}>{label}</Text>
        </View>
      </LinearGradient>
    </Animated.View>
  );
};

// Action Button Component
const ActionButton = ({ icon, label }) => {
  const [pressed, setPressed] = useState(false);

  return (
    <TouchableOpacity
      style={[styles.actionButton, pressed && styles.actionButtonPressed]}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      activeOpacity={0.9}
    >
      <Text style={styles.actionIcon}>{icon}</Text>
      <Text style={styles.actionLabel}>{label}</Text>
    </TouchableOpacity>
  );
};

// Activity Item Component
const ActivityItem = ({ icon, title, subtitle, time }) => {
  return (
    <View style={styles.activityItem}>
      <View style={styles.activityIcon}>
        <Text style={styles.activityEmoji}>{icon}</Text>
      </View>
      <View style={styles.activityContent}>
        <Text style={styles.activityTitle}>{title}</Text>
        <Text style={styles.activitySubtitle}>{subtitle}</Text>
      </View>
      <Text style={styles.activityTime}>{time}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7FFFE',
  },
  header: {
    paddingTop: 60,
    paddingBottom: 40,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerContent: {
    alignItems: 'center',
  },
  logo: {
    fontSize: 32,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
  },
  alertCard: {
    backgroundColor: '#FFF4E6',
    marginHorizontal: 20,
    marginTop: -20,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  alertIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#FFE5CC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  alertEmoji: {
    fontSize: 24,
  },
  alertContent: {
    flex: 1,
    marginLeft: 12,
  },
  alertTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#CC5500',
    marginBottom: 2,
  },
  alertText: {
    fontSize: 13,
    color: '#8B5A00',
  },
  alertButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#FF8C00',
    borderRadius: 20,
  },
  alertButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 20,
    gap: 12,
  },
  statCard: {
    width: (width - 52) / 2,
    borderRadius: 16,
    overflow: 'hidden',
  },
  statGradient: {
    padding: 16,
  },
  statIcon: {
    fontSize: 32,
    marginBottom: 12,
  },
  statContent: {
    gap: 4,
  },
  statValueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '800',
  },
  statUnit: {
    fontSize: 12,
    color: '#5A7373',
    fontWeight: '600',
  },
  statLabel: {
    fontSize: 13,
    color: '#5A7373',
    fontWeight: '500',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A3A3A',
    marginBottom: 16,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  actionButton: {
    width: (width - 52) / 2,
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  actionButtonPressed: {
    transform: [{ scale: 0.98 }],
  },
  actionIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  actionLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1A3A3A',
    textAlign: 'center',
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  activityIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#E8F6F4',
    justifyContent: 'center',
    alignItems: 'center',
  },
  activityEmoji: {
    fontSize: 20,
  },
  activityContent: {
    flex: 1,
    marginLeft: 12,
  },
  activityTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A3A3A',
    marginBottom: 2,
  },
  activitySubtitle: {
    fontSize: 12,
    color: '#5A7373',
  },
  activityTime: {
    fontSize: 12,
    color: '#8FA8A3',
    fontWeight: '500',
  },
});
