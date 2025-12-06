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

export default function MonitorScreen() {
  const [selectedField, setSelectedField] = useState(1);
  const [fadeAnim] = useState(new Animated.Value(0));

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, [selectedField]);

  const fields = [
    { id: 1, name: '1-dala', area: '2.5 gektar', status: 'active' },
    { id: 2, name: '2-dala', area: '3.2 gektar', status: 'warning' },
    { id: 3, name: '3-dala', area: '2.8 gektar', status: 'active' },
    { id: 4, name: '4-dala', area: '4.0 gektar', status: 'inactive' },
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={['#0D7C66', '#41B8A6']}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Text style={styles.headerTitle}>Real vaqt monitoring</Text>
        <Text style={styles.headerSubtitle}>
          Barcha dalalarni kuzatib boring
        </Text>
      </LinearGradient>

      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Field Selector */}
        <View style={styles.fieldSelector}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.fieldScrollContent}
          >
            {fields.map((field) => (
              <TouchableOpacity
                key={field.id}
                style={[
                  styles.fieldButton,
                  selectedField === field.id && styles.fieldButtonActive,
                ]}
                onPress={() => setSelectedField(field.id)}
              >
                <View style={styles.fieldButtonContent}>
                  <Text
                    style={[
                      styles.fieldButtonName,
                      selectedField === field.id && styles.fieldButtonTextActive,
                    ]}
                  >
                    {field.name}
                  </Text>
                  <Text
                    style={[
                      styles.fieldButtonArea,
                      selectedField === field.id && styles.fieldButtonTextActive,
                    ]}
                  >
                    {field.area}
                  </Text>
                </View>
                <View
                  style={[
                    styles.statusDot,
                    field.status === 'active' && styles.statusActive,
                    field.status === 'warning' && styles.statusWarning,
                    field.status === 'inactive' && styles.statusInactive,
                  ]}
                />
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Main Metrics */}
        <Animated.View style={{ opacity: fadeAnim }}>
          {/* Water Level */}
          <View style={styles.metricCard}>
            <View style={styles.metricHeader}>
              <View style={styles.metricIconBox}>
                <Text style={styles.metricIcon}>💧</Text>
              </View>
              <View style={styles.metricInfo}>
                <Text style={styles.metricLabel}>Suv sathi</Text>
                <Text style={styles.metricValue}>78%</Text>
              </View>
            </View>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: '78%' }]} />
            </View>
            <Text style={styles.metricSubtext}>
              Normal daraja • So'nggi yangilanish: 2 daqiqa oldin
            </Text>
          </View>

          {/* Soil Moisture */}
          <View style={styles.metricCard}>
            <View style={styles.metricHeader}>
              <View style={[styles.metricIconBox, { backgroundColor: '#FFE5CC' }]}>
                <Text style={styles.metricIcon}>🌱</Text>
              </View>
              <View style={styles.metricInfo}>
                <Text style={styles.metricLabel}>Tuproq namligi</Text>
                <Text style={[styles.metricValue, { color: '#FF8C00' }]}>
                  45%
                </Text>
              </View>
            </View>
            <View style={styles.progressBar}>
              <View
                style={[
                  styles.progressFill,
                  { width: '45%', backgroundColor: '#FF8C00' },
                ]}
              />
            </View>
            <View style={styles.warningBox}>
              <Text style={styles.warningIcon}>⚠️</Text>
              <Text style={styles.warningText}>
                Past daraja - sug'orish tavsiya etiladi
              </Text>
            </View>
          </View>

          {/* Temperature */}
          <View style={styles.metricCard}>
            <View style={styles.metricHeader}>
              <View style={[styles.metricIconBox, { backgroundColor: '#FFE5E5' }]}>
                <Text style={styles.metricIcon}>🌡️</Text>
              </View>
              <View style={styles.metricInfo}>
                <Text style={styles.metricLabel}>Harorat</Text>
                <Text style={[styles.metricValue, { color: '#E74C3C' }]}>
                  28°C
                </Text>
              </View>
            </View>
            <View style={styles.tempRange}>
              <View style={styles.tempItem}>
                <Text style={styles.tempLabel}>Min</Text>
                <Text style={styles.tempText}>18°C</Text>
              </View>
              <View style={styles.tempDivider} />
              <View style={styles.tempItem}>
                <Text style={styles.tempLabel}>Max</Text>
                <Text style={styles.tempText}>32°C</Text>
              </View>
            </View>
          </View>

          {/* Sensor Status */}
          <View style={styles.sensorSection}>
            <Text style={styles.sectionTitle}>Datchiklar holati</Text>
            <SensorCard
              name="Suv oqimi datchigi"
              status="Faol"
              value="2.5 l/s"
              color="#0D7C66"
            />
            <SensorCard
              name="Bosim datchigi"
              status="Faol"
              value="3.2 bar"
              color="#2D9CDB"
            />
            <SensorCard
              name="pH datchigi"
              status="Faol"
              value="6.8"
              color="#41B8A6"
            />
            <SensorCard
              name="EC datchigi"
              status="Tekshirish"
              value="--"
              color="#FF8C00"
            />
          </View>

          {/* Control Actions */}
          <View style={styles.controlSection}>
            <Text style={styles.sectionTitle}>Boshqarish</Text>
            <View style={styles.controlButtons}>
              <TouchableOpacity style={styles.controlButton}>
                <LinearGradient
                  colors={['#0D7C66', '#41B8A6']}
                  style={styles.controlGradient}
                >
                  <Text style={styles.controlIcon}>▶️</Text>
                  <Text style={styles.controlText}>Boshlash</Text>
                </LinearGradient>
              </TouchableOpacity>
              <TouchableOpacity style={styles.controlButton}>
                <View style={[styles.controlGradient, styles.controlSecondary]}>
                  <Text style={styles.controlIcon}>⏸️</Text>
                  <Text style={[styles.controlText, { color: '#1A3A3A' }]}>
                    To'xtatish
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>
        </Animated.View>

        <View style={{ height: 30 }} />
      </ScrollView>
    </View>
  );
}

// Sensor Card Component
const SensorCard = ({ name, status, value, color }) => {
  return (
    <View style={styles.sensorCard}>
      <View style={[styles.sensorDot, { backgroundColor: color }]} />
      <View style={styles.sensorContent}>
        <Text style={styles.sensorName}>{name}</Text>
        <Text style={styles.sensorStatus}>{status}</Text>
      </View>
      <Text style={[styles.sensorValue, { color }]}>{value}</Text>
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
    paddingBottom: 30,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  content: {
    flex: 1,
  },
  fieldSelector: {
    paddingVertical: 20,
  },
  fieldScrollContent: {
    paddingHorizontal: 20,
    gap: 12,
  },
  fieldButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: 'transparent',
    minWidth: 140,
  },
  fieldButtonActive: {
    backgroundColor: '#E8F6F4',
    borderColor: '#0D7C66',
  },
  fieldButtonContent: {
    flex: 1,
  },
  fieldButtonName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1A3A3A',
  },
  fieldButtonArea: {
    fontSize: 12,
    color: '#5A7373',
    marginTop: 2,
  },
  fieldButtonTextActive: {
    color: '#0D7C66',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginLeft: 12,
  },
  statusActive: {
    backgroundColor: '#27AE60',
  },
  statusWarning: {
    backgroundColor: '#FF8C00',
  },
  statusInactive: {
    backgroundColor: '#BDC3C7',
  },
  metricCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginBottom: 16,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  metricHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  metricIconBox: {
    width: 56,
    height: 56,
    borderRadius: 14,
    backgroundColor: '#E8F6F4',
    justifyContent: 'center',
    alignItems: 'center',
  },
  metricIcon: {
    fontSize: 28,
  },
  metricInfo: {
    marginLeft: 16,
    flex: 1,
  },
  metricLabel: {
    fontSize: 13,
    color: '#5A7373',
    marginBottom: 4,
    fontWeight: '500',
  },
  metricValue: {
    fontSize: 32,
    fontWeight: '800',
    color: '#0D7C66',
  },
  progressBar: {
    height: 8,
    backgroundColor: '#E8F6F4',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 12,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#0D7C66',
    borderRadius: 4,
  },
  metricSubtext: {
    fontSize: 12,
    color: '#8FA8A3',
  },
  warningBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF4E6',
    padding: 12,
    borderRadius: 8,
  },
  warningIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  warningText: {
    fontSize: 12,
    color: '#CC5500',
    fontWeight: '600',
    flex: 1,
  },
  tempRange: {
    flexDirection: 'row',
    backgroundColor: '#F7FFFE',
    borderRadius: 12,
    padding: 16,
  },
  tempItem: {
    flex: 1,
    alignItems: 'center',
  },
  tempLabel: {
    fontSize: 12,
    color: '#5A7373',
    marginBottom: 4,
  },
  tempText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A3A3A',
  },
  tempDivider: {
    width: 1,
    backgroundColor: '#E8F6F4',
    marginHorizontal: 16,
  },
  sensorSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A3A3A',
    marginBottom: 16,
  },
  sensorCard: {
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
  sensorDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 12,
  },
  sensorContent: {
    flex: 1,
  },
  sensorName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A3A3A',
    marginBottom: 2,
  },
  sensorStatus: {
    fontSize: 12,
    color: '#5A7373',
  },
  sensorValue: {
    fontSize: 16,
    fontWeight: '700',
  },
  controlSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  controlButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  controlButton: {
    flex: 1,
    borderRadius: 16,
    overflow: 'hidden',
  },
  controlGradient: {
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  controlSecondary: {
    backgroundColor: '#E8F6F4',
  },
  controlIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  controlText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
